import { useState } from "react";
import { CarEntry, FormProps } from "../types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import EditIcon from "@mui/icons-material/Edit";
import {
	Button,
	Dialog,
	DialogActions,
	DialogTitle,
	IconButton,
} from "@mui/material";
import CarDialogContent from "./CarDialogContent";
import { updateCar } from "../api/carapi";

function EditCar({ cardata }: FormProps) {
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
		setCar({
			brand: cardata.brand,
			model: cardata.model,
			color: cardata.color,
			registerNumber: cardata.registerNumber,
			modelYear: cardata.modelYear,
			price: cardata.price,
		});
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

	const { mutate } = useMutation(updateCar, {
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["cars"] });
		},
		onError: (error) => {
			console.log(error);
		},
	});

	const handleUpdate = () => {
		const carEntry: CarEntry = { car: car, url: cardata._links.self.href };
		mutate(carEntry);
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
			<IconButton aria-label="edit" size="small" onClick={handleOpenModel}>
				<EditIcon fontSize="small" />
			</IconButton>
			<Dialog open={open} onClose={handleCloseModel}>
				<DialogTitle>Update Car</DialogTitle>
				<CarDialogContent car={car} handleChange={handleChange} />
				<DialogActions>
					<Button onClick={handleCloseModel}>Cancel</Button>
					<Button onClick={handleUpdate}>Update</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}

export default EditCar;
