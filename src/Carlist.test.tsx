import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import Carlist from "./components/Carlist";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import userEvent from "@testing-library/user-event";

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			retry: false,
		},
	},
});

const wrapper = ({ children }: { children: React.ReactNode }) => (
	<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

describe("Car List Tests", () => {
	test("Component renders", () => {
		render(<Carlist />, { wrapper });
		expect(screen.getByText(/Loading/)).toBeInTheDocument();
	});

	test("Cars are fetced", async () => {
		render(<Carlist />, { wrapper });
		await waitFor(() => screen.getByText(/New Car/i));
		expect(screen.getByText(/Mitsubishi/i));
		expect(screen.queryAllByText(/Toyota/i).length).toBeGreaterThan(0);
		expect((await screen.findAllByText(/Toyota/i)).length).toBeGreaterThan(0);
	});

	test("Open New Car Modal", async () => {
		render(<Carlist />, { wrapper });
		const newCarBtn = screen.getByText(/New Car/i);
		await waitFor(() => newCarBtn);
		expect(newCarBtn).toBeInTheDocument();
	});
	test("Open New Car Modal", async () => {
		render(<Carlist />, { wrapper });
		const newCarBtn = screen.getByText(/New Car/i);
		await waitFor(() => newCarBtn);
		await userEvent.click(newCarBtn);
		expect(screen.getByText(/Save/i)).toBeInTheDocument();
	});
});
