import axios from "axios";
import { useCallback, useEffect, useRef, useState } from "react";
import { refreshSession } from "../api/client";

const STORAGE_KEY = "car-shop-last-activity";
const ACTIVITY_EVENTS = [
	"mousemove",
	"mousedown",
	"keydown",
	"scroll",
	"touchstart",
] as const;
const WRITE_THROTTLE_MS = 5_000;

// Timestamps are shared through localStorage so ALL tabs agree on "last activity":
// being busy in tab A keeps tab B from logging you out. It's only a number, never a secret.
function readStoredActivity(): number {
	try {
		const value = Number(localStorage.getItem(STORAGE_KEY));
		return Number.isFinite(value) ? value : 0;
	} catch {
		return 0; // storage unavailable: this tab's own in-memory timestamp is used
	}
}

function writeStoredActivity(timestamp: number): void {
	try {
		localStorage.setItem(STORAGE_KEY, String(timestamp));
	} catch {
		// ignore
	}
}

interface Options {
	/** Only run while someone is logged in. */
	enabled: boolean;
	/** Total inactivity before logout. Default 15 min. */
	idleMs?: number;
	/** How long before logout the warning dialog appears. Default 60 s. */
	warningMs?: number;
	/** While the user is active, extend the server session this often. Default 10 min. */
	keepAliveMs?: number;
	onTimeout: () => void;
}

export function useIdleLogout({
	enabled,
	idleMs = 15 * 60_000,
	warningMs = 60_000,
	keepAliveMs = 10 * 60_000,
	onTimeout,
}: Options) {
	const [secondsLeft, setSecondsLeft] = useState<number | null>(null);

	const lastActivity = useRef(Date.now());
	const lastWrite = useRef(0);
	const lastKeepAlive = useRef(Date.now());
	const warningVisible = useRef(false);

	// Keep the latest callback without restarting the timers when it changes.
	const onTimeoutRef = useRef(onTimeout);
	useEffect(() => {
		onTimeoutRef.current = onTimeout;
	}, [onTimeout]);

	// Ask the server to extend the session. A 401 means the session is already dead
	// (revoked, or past the absolute cap), so log out now instead of at the next request.
	const keepAlive = useCallback(() => {
		refreshSession().catch((error: unknown) => {
			if (axios.isAxiosError(error) && error.response?.status === 401) {
				onTimeoutRef.current();
			}
		});
	}, []);

	// Called by the "Stay signed in" button.
	const stayActive = useCallback(() => {
		const now = Date.now();
		lastActivity.current = now;
		lastWrite.current = now;
		lastKeepAlive.current = now;
		writeStoredActivity(now);
		warningVisible.current = false;
		setSecondsLeft(null);
		keepAlive();
	}, [keepAlive]);

	useEffect(() => {
		if (!enabled) return;

		// A fresh login counts as activity.
		const start = Date.now();
		lastActivity.current = start;
		lastWrite.current = start;
		lastKeepAlive.current = start;
		writeStoredActivity(start);

		let fired = false;

		const onActivity = () => {
			// While the warning is up only the button counts, so wiggling the mouse
			// can't silently dismiss it.
			if (warningVisible.current) return;
			const now = Date.now();
			lastActivity.current = now;
			if (now - lastWrite.current > WRITE_THROTTLE_MS) {
				lastWrite.current = now;
				writeStoredActivity(now);
			}
		};
		ACTIVITY_EVENTS.forEach((name) =>
			window.addEventListener(name, onActivity, { passive: true }),
		);

		const tick = () => {
			if (fired) return;
			const now = Date.now();
			const last = Math.max(lastActivity.current, readStoredActivity());
			const idleFor = now - last;

			if (idleFor >= idleMs) {
				fired = true;
				warningVisible.current = false;
				setSecondsLeft(null);
				onTimeoutRef.current();
				return;
			}

			if (idleFor >= idleMs - warningMs) {
				warningVisible.current = true;
				setSecondsLeft(Math.ceil((idleMs - idleFor) / 1000));
				return;
			}

			if (warningVisible.current) {
				// Activity in another tab dismissed the warning.
				warningVisible.current = false;
				setSecondsLeft(null);
			}

			if (now - lastKeepAlive.current >= keepAliveMs) {
				lastKeepAlive.current = now;
				keepAlive();
			}
		};

		// Browsers throttle timers in background tabs, so also check when the tab comes back.
		const onVisible = () => {
			if (document.visibilityState === "visible") tick();
		};
		document.addEventListener("visibilitychange", onVisible);
		const intervalId = window.setInterval(tick, 1000);

		return () => {
			window.clearInterval(intervalId);
			document.removeEventListener("visibilitychange", onVisible);
			ACTIVITY_EVENTS.forEach((name) =>
				window.removeEventListener(name, onActivity),
			);
			warningVisible.current = false;
			setSecondsLeft(null);
		};
	}, [enabled, idleMs, warningMs, keepAliveMs, keepAlive]);

	return { secondsLeft: enabled ? secondsLeft : null, stayActive };
}
