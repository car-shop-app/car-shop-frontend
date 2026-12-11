import { useQueryClient } from "@tanstack/react-query";
import {
	ReactNode,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { login as loginRequest, logout as logoutRequest } from "../api/authApi";
import { refreshSession, setAuthFailureHandler } from "../api/client";
import { Credentials, UserInfo } from "../types";
import { AuthContext, AuthContextValue, AuthStatus } from "./authContext";
import { tokenStore } from "./tokenStore";

const CHANNEL_NAME = "car-shop-auth";

// Must be rendered INSIDE <QueryClientProvider> so logout can wipe the query cache.
export function AuthProvider({ children }: { children: ReactNode }) {
	const queryClient = useQueryClient();
	const [user, setUser] = useState<UserInfo | null>(null);
	const [status, setStatus] = useState<AuthStatus>("loading");
	const channelRef = useRef<BroadcastChannel | null>(null);

	const startSession = useCallback((info: UserInfo) => {
		setUser(info);
		setStatus("authenticated");
	}, []);

	// Local-only teardown (no server call). Also drops cached car data so the
	// next user of this browser never sees the previous user's data.
	const clearSession = useCallback(() => {
		tokenStore.clear();
		queryClient.clear();
		setUser(null);
		setStatus("unauthenticated");
	}, [queryClient]);

	// 1. Restore the session on page load: the httpOnly cookie is exchanged for a
	//    fresh access token. A 401 simply means "not logged in".
	useEffect(() => {
		let cancelled = false;
		refreshSession()
			.then((data) => {
				if (!cancelled) startSession(data.user);
			})
			.catch(() => {
				if (!cancelled) setStatus("unauthenticated");
			});
		return () => {
			cancelled = true;
		};
	}, [startSession]);

	// 2. The axios interceptor calls this when a refresh fails (session is dead).
	useEffect(() => {
		setAuthFailureHandler(clearSession);
		return () => setAuthFailureHandler(null);
	}, [clearSession]);

	// 3. Keep tabs in sync: log out everywhere, and pick up a login from another tab.
	useEffect(() => {
		if (typeof BroadcastChannel === "undefined") return;
		const channel = new BroadcastChannel(CHANNEL_NAME);
		channelRef.current = channel;
		channel.onmessage = (event: MessageEvent<string>) => {
			if (event.data === "logout") {
				clearSession();
			} else if (event.data === "login" && !tokenStore.get()) {
				refreshSession()
					.then((data) => startSession(data.user))
					.catch(() => undefined);
			}
		};
		return () => {
			channel.close();
			channelRef.current = null;
		};
	}, [clearSession, startSession]);

	const login = useCallback(
		async (credentials: Credentials) => {
			const data = await loginRequest(credentials);
			startSession(data.user);
			channelRef.current?.postMessage("login");
		},
		[startSession],
	);

	const logout = useCallback(async () => {
		try {
			await logoutRequest();
		} catch {
			// Server unreachable: still end the session locally.
		}
		clearSession();
		channelRef.current?.postMessage("logout");
	}, [clearSession]);

	const value = useMemo<AuthContextValue>(
		() => ({
			user,
			status,
			login,
			logout,
			hasAuthority: (authority: string) =>
				user?.authorities.includes(authority) ?? false,
		}),
		[user, status, login, logout],
	);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
