import {
	act,
	fireEvent,
	render,
	screen,
	waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import App from "./App";
import * as carapi from "./api/carapi";
import * as client from "./api/client";

// The real client talks to the network. Replace it so these tests need no backend.
vi.mock("./api/client", () => ({
	refreshSession: vi.fn(),
	setAuthFailureHandler: vi.fn(),
	authHttp: { post: vi.fn() },
	api: {},
}));
vi.mock("./api/carapi");

const adminSession = {
	accessToken: "test-token",
	user: { username: "admin", authorities: ["ROLE_ADMIN"] },
};

describe("App component tests", () => {
	beforeEach(() => {
		localStorage.clear();
		vi.mocked(carapi.getCars).mockResolvedValue([]);
	});

	afterEach(() => {
		vi.useRealTimers();
		vi.resetAllMocks();
	});

	test("App Component renders", async () => {
		vi.mocked(client.refreshSession).mockRejectedValue(new Error("no session"));
		render(<App />);
		expect(screen.getByText(/Car Shop/i)).toBeInTheDocument();
		// wait for the session check to finish so no state updates happen after the test
		await screen.findByRole("button", { name: "Login" });
	});

	test("shows the login form when there is no session", async () => {
		vi.mocked(client.refreshSession).mockRejectedValue(new Error("no session"));
		render(<App />);
		expect(
			await screen.findByRole("button", { name: "Login" }),
		).toBeInTheDocument();
	});

	describe("session timeout", () => {
		beforeEach(() => {
			vi.useFakeTimers({ shouldAdvanceTime: true });
			vi.mocked(client.refreshSession).mockResolvedValue(adminSession);
		});

		test("warns before the idle timeout and 'Stay signed in' keeps the session", async () => {
			render(<App />);
			await screen.findByText("Add New Car");

			act(() => {
				vi.advanceTimersByTime(14 * 60_000 + 1_000); // 14 min idle: warning window
			});
			expect(await screen.findByText("Still there?")).toBeInTheDocument();

			fireEvent.click(screen.getByRole("button", { name: "Stay signed in" }));
			await waitFor(() =>
				expect(screen.queryByText("Still there?")).not.toBeInTheDocument(),
			);
			expect(screen.getByText("Add New Car")).toBeInTheDocument(); // still logged in
		});

		test("logs the user out when the countdown ends", async () => {
			render(<App />);
			await screen.findByText("Add New Car");

			act(() => {
				vi.advanceTimersByTime(15 * 60_000 + 1_000); // full idle period
			});

			expect(
				await screen.findByRole("button", { name: "Login" }),
			).toBeInTheDocument();
			expect(screen.queryByText("Add New Car")).not.toBeInTheDocument();
		});

		test("'Log out now' ends the session immediately", async () => {
			render(<App />);
			await screen.findByText("Add New Car");

			act(() => {
				vi.advanceTimersByTime(14 * 60_000 + 1_000);
			});
			await screen.findByText("Still there?");

			fireEvent.click(screen.getByRole("button", { name: "Log out now" }));
			expect(
				await screen.findByRole("button", { name: "Login" }),
			).toBeInTheDocument();
		});
	});
});
