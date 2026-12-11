// import { Button, Snackbar, Stack, TextField } from "@mui/material";
// import axios from "axios";
// import React, { useState } from "react";
// import API_CONFIG from "../config/apiConfig";
// import Carlist from "./Carlist";

// function Login() {
// 	const [user, setUser] = useState({ username: "", password: "" });
// 	const [open, setOpen] = useState(false);
// 	const [isAuthenticated, setAuth] = useState(false);

// 	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// 		setUser({ ...user, [e.target.name]: e.target.value });
// 	};

// 	const logout = () => {
// 		sessionStorage.removeItem("jwt");
// 		setAuth(false);
// 	};

// 	const handleLogin = () => {
// 		axios
// 			.post(`${API_CONFIG.SERVER_URL}/login`, user, {
// 				headers: {
// 					"Content-Type": "application/json",
// 				},
// 			})
// 			.then((response) => {
// 				const jwtToken = response.headers.authorization;
// 				if (jwtToken) {
// 					sessionStorage.setItem("jwt", jwtToken);
// 					setAuth(true);
// 				}
// 			})
// 			.catch((err) => {
// 				console.log(err);
// 				setOpen(true);
// 			});
// 	};

// 	if (isAuthenticated) {
// 		return <Carlist />;
// 	} else {
// 		return (
// 			<>
// 				<Stack spacing={2} sx={{ mt: 2, alignItems: "center" }}>
// 					<TextField
// 						label="Username"
// 						name="username"
// 						value={user.username}
// 						onChange={handleChange}
// 					/>
// 					<TextField
// 						label="Password"
// 						name="password"
// 						type="password"
// 						value={user.password}
// 						onChange={handleChange}
// 					/>
// 					<Button variant="outlined" color="primary" onClick={handleLogin}>
// 						Login
// 					</Button>
// 				</Stack>
// 				<Snackbar
// 					open={open}
// 					autoHideDuration={3000}
// 					onClose={() => setOpen(false)}
// 					message="Login failed: Check your username and password"
// 				/>
// 			</>
// 		);
// 	}
// }

// export default Login;

import { Button, Snackbar, Stack, TextField } from "@mui/material";
import React, { useState } from "react";
import { useAuth } from "../auth/useAuth";

function Login() {
	const { login } = useAuth();
	const [user, setUser] = useState({ username: "", password: "" });
	const [open, setOpen] = useState(false);
	const [submitting, setSubmitting] = useState(false);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setUser({ ...user, [e.target.name]: e.target.value });
	};

	const handleLogin = async () => {
		setSubmitting(true);
		try {
			await login(user);
			// On success the parent swaps this component out, so no state updates here.
		} catch {
			setOpen(true);
			setSubmitting(false);
		}
	};

	return (
		<>
			<Stack spacing={2} sx={{ mt: 2, alignItems: "center" }}>
				<TextField
					label="Username"
					name="username"
					value={user.username}
					onChange={handleChange}
				/>
				<TextField
					label="Password"
					name="password"
					type="password"
					value={user.password}
					onChange={handleChange}
				/>
				<Button
					variant="outlined"
					color="primary"
					onClick={handleLogin}
					disabled={submitting}
				>
					Login
				</Button>
			</Stack>
			<Snackbar
				open={open}
				autoHideDuration={3000}
				onClose={() => setOpen(false)}
				message="Login failed: Check your username and password"
			/>
		</>
	);
}

export default Login;
