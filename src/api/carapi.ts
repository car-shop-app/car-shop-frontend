import API_CONFIG from "../config/apiConfig";
import { Car, CarEntry, CarResponse } from "../types";
import { api } from "./client";

export const getCars = async (): Promise<CarResponse[]> => {
	const response = await api.get(API_CONFIG.CAR_BASE_URL);
	return response.data._embedded.cars;
};

export const deleteCar = async (url: string): Promise<CarResponse> => {
	const response = await api.delete(url);
	return response.data;
};

export const updateCar = async ({
	car,
	url,
}: CarEntry): Promise<CarResponse> => {
	const response = await api.put(url, car);
	return response.data;
};

export const addCar = async (car: Car): Promise<CarResponse> => {
	const response = await api.post(API_CONFIG.CAR_BASE_URL, car);
	return response.data;
};
