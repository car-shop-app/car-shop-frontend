import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import API_CONFIG from "../config/apiConfig";
import { tokenStore } from "../auth/tokenStore";
import { AuthResponse } from "../types";

/**
 * Used for /login, /auth/refresh and /auth/logout. No interceptors, so a failing
 * refresh can never trigger another refresh. withCredentials is what makes the
 * browser send and accept the httpOnly refresh cookie. The X-Requested-With header
 * is required by the backend on the cookie endpoints (CSRF defence).
 */
export const authHttp = axios.create({
	baseURL: API_CONFIG.SERVER_URL,
	withCredentials: true,
	headers: {
		"Content-Type": "application/json",
		"X-Requested-With": "XMLHttpRequest",
	},
});

/** Used for all data calls. Sends the in-memory access token as a Bearer header. */
export const api = axios.create({
	baseURL: API_CONFIG.SERVER_URL,
	headers: { "Content-Type": "application/json" },
});

// ---- refresh (single-flight) ------------------------------------------------------

let inFlight: Promise<AuthResponse> | null = null;

// Refresh tokens rotate, so two refreshes using the same cookie must never run at once.
// Within a tab, callers share one promise (this also covers React StrictMode running
// effects twice in dev). Across tabs, the Web Locks API serialises them.
async function withTabLock<T>(fn: () => Promise<T>): Promise<T> {
	if (typeof navigator !== "undefined" && "locks" in navigator) {
		return await navigator.locks.request("car-shop-auth-refresh", fn);
	}
	return fn();
}

export function refreshSession(): Promise<AuthResponse> {
	if (!inFlight) {
		inFlight = withTabLock(async () => {
			const { data } = await authHttp.post<AuthResponse>("/auth/refresh");
			tokenStore.set(data.accessToken);
			return data;
		}).finally(() => {
			inFlight = null;
		});
	}
	return inFlight;
}

// ---- interceptors -----------------------------------------------------------------

let onAuthFailure: (() => void) | null = null;

/** AuthProvider registers this so a dead session logs the user out of the UI. */
export const setAuthFailureHandler = (handler: (() => void) | null): void => {
	onAuthFailure = handler;
};

api.interceptors.request.use((config) => {
	const token = tokenStore.get();
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

type RetriableConfig = InternalAxiosRequestConfig & { _retried?: boolean };

api.interceptors.response.use(
	(response) => response,
	async (error: AxiosError) => {
		const original = error.config as RetriableConfig | undefined;

		// Only an expired/invalid access token (401) is worth a refresh. 403 means
		// "authenticated but not allowed" and must not be retried.
		if (error.response?.status !== 401 || !original || original._retried) {
			return Promise.reject(error);
		}
		original._retried = true;

		let accessToken: string;
		try {
			({ accessToken } = await refreshSession());
		} catch {
			tokenStore.clear();
			onAuthFailure?.();
			return Promise.reject(error);
		}

		original.headers.Authorization = `Bearer ${accessToken}`;
		return api(original);
	},
);
