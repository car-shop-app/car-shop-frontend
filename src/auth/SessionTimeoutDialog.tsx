import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogContentText,
	DialogTitle,
} from "@mui/material";

interface Props {
	open: boolean;
	secondsLeft: number;
	onStay: () => void;
	onLogout: () => void;
}

// No onClose on purpose: clicking the backdrop or pressing Escape must not dismiss it.
function SessionTimeoutDialog({ open, secondsLeft, onStay, onLogout }: Props) {
	return (
		<Dialog
			open={open}
			aria-labelledby="session-timeout-title"
			aria-describedby="session-timeout-text"
		>
			<DialogTitle id="session-timeout-title">Still there?</DialogTitle>
			<DialogContent>
				<DialogContentText id="session-timeout-text" aria-live="polite">
					You'll be signed out in {secondsLeft} second
					{secondsLeft === 1 ? "" : "s"} because of inactivity.
				</DialogContentText>
			</DialogContent>
			<DialogActions>
				<Button onClick={onLogout}>Log out now</Button>
				<Button onClick={onStay} variant="contained" autoFocus>
					Stay signed in
				</Button>
			</DialogActions>
		</Dialog>
	);
}

export default SessionTimeoutDialog;
