import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { AxiosError } from "axios";
import { beforeEach, describe, expect, test, vi } from "vitest";
import * as carapi from "../api/carapi";
import Carlist from "./Carlist";

vi.mock("../api/carapi");

const car = {
	brand: "Toyota",
	model: "Corolla",
	color: "red",
	registerNumber: "ABC-1",
	modelYear: 2020,
	price: 1000,
	_links: {
		self: { href: "http://x/api/cars/1" },
		car: { href: "http://x/api/cars/1" },
		owner: { href: "http://x/api/cars/1/owner" },
	},
};

function renderList(canModify?: boolean) {
	const client = new QueryClient();
	return render(
		<QueryClientProvider client={client}>
			<Carlist canModify={canModify} />
		</QueryClientProvider>,
	);
}

describe("Carlist", () => {
	beforeEach(() => {
		vi.resetAllMocks();
	});

	test("shows Loading... only while the request is pending", async () => {
		vi.mocked(carapi.getCars).mockReturnValue(new Promise(() => undefined));
		renderList();
		expect(screen.getByText(/Loading/)).toBeInTheDocument();
	});

	test("shows an error (not Loading forever) when the request fails with 403", async () => {
		const err = new AxiosError(
			"denied",
			"ERR_BAD_REQUEST",
			undefined,
			undefined,
			{
				status: 403,
			} as never,
		);
		vi.mocked(carapi.getCars).mockRejectedValue(err);
		renderList();
		expect(
			await screen.findByText(/Error when fetching cars/),
		).toBeInTheDocument();
		expect(screen.getByText(/403/)).toBeInTheDocument();
		expect(screen.queryByText(/Loading/)).not.toBeInTheDocument();
	});

	test("hides edit and delete buttons unless canModify", async () => {
		vi.mocked(carapi.getCars).mockResolvedValue([car]);
		renderList(false);
		await screen.findByText("Add New Car");
		expect(await screen.findByText("Toyota")).toBeInTheDocument(); // data grid rendered
		expect(screen.queryByLabelText("edit")).not.toBeInTheDocument();
		expect(screen.queryByLabelText("delete")).not.toBeInTheDocument();
	});

	test("shows edit and delete buttons when canModify", async () => {
		vi.mocked(carapi.getCars).mockResolvedValue([car]);
		renderList(true);
		await screen.findByText("Add New Car");
		expect(await screen.findByLabelText("edit")).toBeInTheDocument();
		expect(await screen.findByLabelText("delete")).toBeInTheDocument();
	});
});
