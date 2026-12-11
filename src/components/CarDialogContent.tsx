import { DialogContent, Stack, TextField } from "@mui/material";
import { DialogFormProps } from "../types";

function CarDialogContent({ car, handleChange }: DialogFormProps) {
	return (
		<>
			<DialogContent>
				<Stack spacing={2} sx={{ mt: 1 }}>
					<TextField
						label="Brand"
						name="brand"
						value={car.brand}
						onChange={handleChange}
					/>
					<TextField
						label="Model"
						name="model"
						value={car.model}
						onChange={handleChange}
					/>
					<TextField
						label="Color"
						name="color"
						value={car.color}
						onChange={handleChange}
					/>
					<TextField
						label="Reg.nr"
						name="registerNumber"
						value={car.registerNumber}
						onChange={handleChange}
					/>
					<TextField
						label="Model Year"
						name="modelYear"
						value={car.modelYear}
						onChange={handleChange}
					/>
					<br />
					<TextField
						label="Price"
						name="price"
						value={car.price}
						onChange={handleChange}
					/>
					<br />
				</Stack>
			</DialogContent>
		</>
	);
}

export default CarDialogContent;
