import { Button, Dialog, DialogActions, DialogTitle } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { addCar } from "../api/carapi";
import CarDialogContent from "./CarDialogContent";

function AddCar() {
	const queryClient = useQueryClient();
	const [open, setOpen] = useState(false);
	const [car, setCar] = useState({
		brand: "",
		model: "",
		color: "",
		registerNumber: "",
		modelYear: 0,
		price: 0,
	});

	const handleOpenModel = () => {
		setOpen(true);
	};

	const handleCloseModel = () => {
		setOpen(false);
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setCar({
			...car,
			[e.target.name]: e.target.value,
		});
	};

	const { mutate } = useMutation(addCar, {
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["cars"] });
		},
		onError: (error) => {
			console.log(error);
		},
	});

	const handleSave = () => {
		mutate(car);
		setCar({
			brand: "",
			model: "",
			color: "",
			registerNumber: "",
			modelYear: 0,
			price: 0,
		});
		handleCloseModel();
	};

	return (
		<>
			<Button onClick={handleOpenModel}>Add New Car</Button>
			<Dialog open={open} onClose={handleCloseModel}>
				<DialogTitle>New Car</DialogTitle>
				<CarDialogContent car={car} handleChange={handleChange} />
				<DialogActions>
					<Button onClick={handleCloseModel}>Cancel</Button>
					<Button onClick={handleSave}>Save</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}

export default AddCar;
