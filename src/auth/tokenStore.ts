// The access token lives only in this module-level variable: never in
// sessionStorage/localStorage, so injected scripts can't read it from storage.
// It is lost on page reload on purpose; the httpOnly refresh cookie restores it.
let accessToken: string | null = null;

export const tokenStore = {
	get: (): string | null => accessToken,
	set: (token: string): void => {
		accessToken = token;
	},
	clear: (): void => {
		accessToken = null;
	},
};
