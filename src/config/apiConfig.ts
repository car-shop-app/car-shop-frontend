const SERVER_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8080";

const API_CONFIG = {
	SERVER_URL,
	CAR_BASE_URL: `${SERVER_URL}/api/cars`,
};

export default API_CONFIG;
