import {
	AppBar,
	Box,
	Button,
	CircularProgress,
	Container,
	CssBaseline,
	Toolbar,
	Typography,
} from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./auth/AuthProvider";
import { useAuth } from "./auth/useAuth";
import Carlist from "./components/Carlist";
import Login from "./components/Login";
import { useIdleLogout } from "./auth/useIdleLogout";
import SessionTimeoutDialog from "./auth/SessionTimeoutDialog";

const queryClient = new QueryClient();

function AppContent() {
	const { user, status, logout, hasAuthority } = useAuth();

	const { secondsLeft, stayActive } = useIdleLogout({
		enabled: status === "authenticated",
		onTimeout: logout,
	});

	return (
		<>
			<AppBar position="static">
				<Toolbar>
					<Typography variant="h6" sx={{ flexGrow: 1 }}>
						Car Shop
					</Typography>
					{user && (
						<>
							<Typography variant="body1" sx={{ mr: 2 }}>
								{user.username}
							</Typography>
							<Button color="inherit" onClick={() => logout()}>
								Logout
							</Button>
						</>
					)}
				</Toolbar>
			</AppBar>

			{status === "loading" && (
				<Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
					<CircularProgress aria-label="Checking session" />
				</Box>
			)}
			{status === "authenticated" && (
				<Carlist canModify={hasAuthority("ROLE_ADMIN")} />
			)}
			{status === "unauthenticated" && <Login />}

			<SessionTimeoutDialog
				open={secondsLeft !== null}
				secondsLeft={secondsLeft ?? 0}
				onStay={stayActive}
				onLogout={() => logout()}
			/>
		</>
	);
}

function App() {
	return (
		<Container maxWidth="xl">
			<CssBaseline />
			<QueryClientProvider client={queryClient}>
				<AuthProvider>
					<AppContent />
				</AuthProvider>
			</QueryClientProvider>
		</Container>
	);
}

export default App;
