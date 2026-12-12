import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import SessionTimeoutDialog from "./SessionTimeoutDialog";

function setup(props: { open?: boolean; secondsLeft?: number } = {}) {
	const onStay = vi.fn();
	const onLogout = vi.fn();
	render(
		<SessionTimeoutDialog
			open={props.open ?? true}
			secondsLeft={props.secondsLeft ?? 30}
			onStay={onStay}
			onLogout={onLogout}
		/>,
	);
	return { onStay, onLogout };
}

describe("SessionTimeoutDialog", () => {
	test("shows the warning and the countdown", () => {
		setup({ secondsLeft: 30 });
		expect(screen.getByText("Still there?")).toBeInTheDocument();
		expect(screen.getByText(/30 seconds/)).toBeInTheDocument();
	});

	test("uses the singular form for one second", () => {
		setup({ secondsLeft: 1 });
		expect(screen.getByText(/1 second because/)).toBeInTheDocument();
	});

	test("renders nothing while closed", () => {
		setup({ open: false });
		expect(screen.queryByText("Still there?")).not.toBeInTheDocument();
	});

	test("'Stay signed in' calls onStay", () => {
		const { onStay, onLogout } = setup();
		fireEvent.click(screen.getByRole("button", { name: "Stay signed in" }));
		expect(onStay).toHaveBeenCalledTimes(1);
		expect(onLogout).not.toHaveBeenCalled();
	});

	test("'Log out now' calls onLogout", () => {
		const { onStay, onLogout } = setup();
		fireEvent.click(screen.getByRole("button", { name: "Log out now" }));
		expect(onLogout).toHaveBeenCalledTimes(1);
		expect(onStay).not.toHaveBeenCalled();
	});

	test("is not dismissed by the Escape key", () => {
		setup();
		fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
		expect(screen.getByText("Still there?")).toBeInTheDocument();
	});
});
