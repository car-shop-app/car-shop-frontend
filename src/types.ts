export interface CarResponse {
	brand: string;
	model: string;
	color: string;
	registerNumber: string;
	modelYear: number;
	price: number;
	_links: {
		self: { href: string };
		car: { href: string };
		owner: { href: string };
	};
}

export interface Car {
	brand: string;
	model: string;
	color: string;
	registerNumber: string;
	modelYear: number;
	price: number;
}

export interface DialogFormProps {
	car: Car;
	handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface FormProps {
	cardata: CarResponse;
}

export interface CarEntry {
	car: Car;
	url: string;
}

// ---- auth ----

export interface Credentials {
	username: string;
	password: string;
}

export interface UserInfo {
	username: string;
	/** Spring authorities, e.g. "ROLE_ADMIN" */
	authorities: string[];
}

export interface AuthResponse {
	accessToken: string;
	user: UserInfo;
}
