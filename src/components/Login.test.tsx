import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAuth } from "../auth/useAuth";
import Login from "./Login";

vi.mock("../auth/useAuth");

const mockLogin = vi.fn();

describe("Login", () => {
	beforeEach(() => {
		vi.resetAllMocks();

		vi.mocked(useAuth).mockReturnValue({
			user: null,
			status: "unauthenticated",
			login: mockLogin,
			logout: vi.fn(),
			hasAuthority: vi.fn().mockReturnValue(false),
		});

		mockLogin.mockResolvedValue(undefined);
	});

	it("submits credentials when the Login button is clicked", async () => {
		const user = userEvent.setup();

		render(<Login />);

		await user.type(screen.getByLabelText("Username"), "admin");

		await user.type(screen.getByLabelText("Password"), "password123");

		await user.click(screen.getByRole("button", { name: "Login" }));

		expect(mockLogin).toHaveBeenCalledTimes(1);

		expect(mockLogin).toHaveBeenCalledWith({
			username: "admin",
			password: "password123",
		});
	});

	it("submits credentials when Enter is pressed in the password field", async () => {
		const user = userEvent.setup();

		render(<Login />);

		await user.type(screen.getByLabelText("Username"), "admin");

		await user.type(screen.getByLabelText("Password"), "password123{Enter}");

		expect(mockLogin).toHaveBeenCalledTimes(1);

		expect(mockLogin).toHaveBeenCalledWith({
			username: "admin",
			password: "password123",
		});
	});

	it("submits credentials when Enter is pressed in the username field", async () => {
		const user = userEvent.setup();

		render(<Login />);

		await user.type(screen.getByLabelText("Password"), "password123");

		await user.type(screen.getByLabelText("Username"), "admin{Enter}");

		expect(mockLogin).toHaveBeenCalledTimes(1);

		expect(mockLogin).toHaveBeenCalledWith({
			username: "admin",
			password: "password123",
		});
	});

	it("disables the Login button while login is pending", async () => {
		const user = userEvent.setup();

		mockLogin.mockImplementation(
			() =>
				new Promise<void>(() => {
					// Intentionally left pending to simulate an ongoing login request.
				}),
		);

		render(<Login />);

		const loginButton = screen.getByRole("button", {
			name: "Login",
		});

		await user.click(loginButton);

		expect(loginButton).toBeDisabled();
		expect(mockLogin).toHaveBeenCalledTimes(1);
	});

	it("displays an error and enables the Login button when login fails", async () => {
		const user = userEvent.setup();

		mockLogin.mockRejectedValue(new Error("Invalid credentials"));

		render(<Login />);

		const loginButton = screen.getByRole("button", {
			name: "Login",
		});

		await user.click(loginButton);

		expect(
			await screen.findByText("Login failed: Check your username and password"),
		).toBeInTheDocument();

		await waitFor(() => {
			expect(loginButton).toBeEnabled();
		});
	});
});
