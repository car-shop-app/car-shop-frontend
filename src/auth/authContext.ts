import { createContext } from "react";
import { Credentials, UserInfo } from "../types";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export interface AuthContextValue {
	user: UserInfo | null;
	status: AuthStatus;
	login: (credentials: Credentials) => Promise<void>;
	logout: () => Promise<void>;
	hasAuthority: (authority: string) => boolean;
}

export const AuthContext = createContext<AuthContextValue | undefined>(
	undefined,
);
