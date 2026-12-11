import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { useIdleLogout } from "./useIdleLogout";

vi.mock("../api/client", () => ({
	refreshSession: vi.fn().mockResolvedValue({}),
}));

const options = {
	enabled: true,
	idleMs: 10_000,
	warningMs: 4_000,
	keepAliveMs: 1_000_000, // out of the way for these tests
};

describe("useIdleLogout", () => {
	beforeEach(() => {
		localStorage.clear();
		vi.useFakeTimers();
	});
	afterEach(() => {
		vi.useRealTimers();
	});

	test("warns, then logs out when the user stays idle", () => {
		const onTimeout = vi.fn();
		const { result } = renderHook(() => useIdleLogout({ ...options, onTimeout }));

		expect(result.current.secondsLeft).toBeNull();

		act(() => {
			vi.advanceTimersByTime(6_000);
		});
		expect(result.current.secondsLeft).toBe(4);
		expect(onTimeout).not.toHaveBeenCalled();

		act(() => {
			vi.advanceTimersByTime(4_000);
		});
		expect(onTimeout).toHaveBeenCalledTimes(1);
	});

	test("activity before the warning resets the countdown", () => {
		const onTimeout = vi.fn();
		const { result } = renderHook(() => useIdleLogout({ ...options, onTimeout }));

		act(() => {
			vi.advanceTimersByTime(5_000);
			window.dispatchEvent(new Event("keydown"));
			vi.advanceTimersByTime(5_000);
		});
		expect(result.current.secondsLeft).toBeNull(); // only 5s idle again, no warning yet
		expect(onTimeout).not.toHaveBeenCalled();
	});

	test("'Stay signed in' dismisses the warning and prevents logout", () => {
		const onTimeout = vi.fn();
		const { result } = renderHook(() => useIdleLogout({ ...options, onTimeout }));

		act(() => {
			vi.advanceTimersByTime(7_000);
		});
		expect(result.current.secondsLeft).not.toBeNull();

		act(() => {
			result.current.stayActive();
		});
		expect(result.current.secondsLeft).toBeNull();

		act(() => {
			vi.advanceTimersByTime(5_000);
		});
		expect(onTimeout).not.toHaveBeenCalled();
	});

	test("mouse movement does not dismiss the warning", () => {
		const onTimeout = vi.fn();
		const { result } = renderHook(() => useIdleLogout({ ...options, onTimeout }));

		act(() => {
			vi.advanceTimersByTime(7_000);
			window.dispatchEvent(new Event("mousemove"));
			vi.advanceTimersByTime(1_000);
		});
		expect(result.current.secondsLeft).toBe(2);
	});

	test("does nothing while logged out", () => {
		const onTimeout = vi.fn();
		renderHook(() => useIdleLogout({ ...options, enabled: false, onTimeout }));

		act(() => {
			vi.advanceTimersByTime(60_000);
		});
		expect(onTimeout).not.toHaveBeenCalled();
	});
});
