import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";
import * as carapi from "./api/carapi";
import Carlist from "./components/Carlist";
import { CarResponse } from "./types";

// Replace the real API module so these tests need no backend and no login.
vi.mock("./api/carapi");

function makeCar(id: number, brand: string, model: string): CarResponse {
	const href = `http://localhost:8080/api/cars/${id}`;
	return {
		brand,
		model,
		color: "red",
		registerNumber: `REG-${id}`,
		modelYear: 2020,
		price: 10000,
		_links: {
			self: { href },
			car: { href },
			owner: { href: `${href}/owner` },
		},
	};
}

const cars = [
	makeCar(1, "Toyota", "Corolla"),
	makeCar(2, "Mitsubishi", "Lancer"),
];

function renderCarlist() {
	// A fresh client per test, so cached data never leaks from one test into the next.
	// Carlist has its own retry rule, so we only make its retries instant (no waiting).
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retryDelay: 0 } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<Carlist />
		</QueryClientProvider>,
	);
}

describe("Car List Tests", () => {
	beforeEach(() => {
		vi.resetAllMocks();
	});

	test("shows Loading... while the cars are being fetched", () => {
		vi.mocked(carapi.getCars).mockReturnValue(new Promise(() => undefined));
		renderCarlist();
		expect(screen.getByText(/Loading/)).toBeInTheDocument();
	});

	test("shows the cars once they are fetched", async () => {
		vi.mocked(carapi.getCars).mockResolvedValue(cars);
		renderCarlist();
		expect(await screen.findByText("Toyota")).toBeInTheDocument();
		expect(screen.getByText("Mitsubishi")).toBeInTheDocument();
		expect(screen.queryByText(/Loading/)).not.toBeInTheDocument();
	});

	test("shows an error message when fetching the cars fails", async () => {
		vi.mocked(carapi.getCars).mockRejectedValue(new Error("network down"));
		renderCarlist();
		expect(
			await screen.findByText(/Error when fetching cars/),
		).toBeInTheDocument();
		expect(screen.queryByText(/Loading/)).not.toBeInTheDocument();
	});

	test("opens the New Car dialog", async () => {
		vi.mocked(carapi.getCars).mockResolvedValue(cars);
		renderCarlist();
		await userEvent.click(
			await screen.findByRole("button", { name: "Add New Car" }),
		);
		expect(await screen.findByText("New Car")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
	});
});
