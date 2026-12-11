import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import App from "./App";

describe("App component tests", () => {
	test("App Component renders", () => {
		render(<App />);
		expect(screen.getByText(/Car Shop/i)).toBeInTheDocument();
	});
});
