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

	const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (submitting) return;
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
			<Stack
				component="form"
				onSubmit={handleLogin}
				spacing={2}
				sx={{ mt: 2, alignItems: "center" }}
			>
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
					type="submit"
					variant="outlined"
					color="primary"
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
