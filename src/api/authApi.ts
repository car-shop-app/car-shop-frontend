import { tokenStore } from "../auth/tokenStore";
import { AuthResponse, Credentials } from "../types";
import { authHttp } from "./client";

export const login = async (
	credentials: Credentials,
): Promise<AuthResponse> => {
	const { data } = await authHttp.post<AuthResponse>("/login", credentials);
	tokenStore.set(data.accessToken);
	return data;
};

/** Revokes the refresh token server-side and clears the cookie. */
export const logout = async (): Promise<void> => {
	await authHttp.post("/auth/logout");
};
