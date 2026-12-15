import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteCar, getCars } from "../api/carapi";
import { DataGrid, GridCellParams, GridColDef } from "@mui/x-data-grid";
import axios from "axios";
import { Alert, IconButton, Snackbar } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState } from "react";
import AddCar from "./AddCar";
import EditCar from "./EditCar";

function httpStatus(error: unknown): number | undefined {
	return axios.isAxiosError(error) ? error.response?.status : undefined;
}

interface CarlistProps {
	canModify?: boolean;
}

function Carlist({ canModify = false }: CarlistProps) {
	const [open, setOpen] = useState(false);
	const queryClient = useQueryClient();
	const columns: GridColDef[] = [
		{ field: "brand", headerName: "Brand", width: 200 },
		{ field: "model", headerName: "Model", width: 200 },
		{ field: "color", headerName: "Color", width: 200 },
		{ field: "registerNumber", headerName: "Reg.nr.", width: 150 },
		{ field: "modelYear", headerName: "Model Year", width: 150 },
		{ field: "price", headerName: "Price", width: 150 },
	];

	if (canModify) {
		columns.push(
			{
				field: "edit",
				headerName: "",
				width: 110,
				sortable: false,
				filterable: false,
				disableColumnMenu: true,
				renderCell: (params: GridCellParams) => <EditCar cardata={params.row} />,
			},
			{
				field: "delete",
				headerName: "",
				width: 110,
				sortable: false,
				filterable: false,
				disableColumnMenu: true,
				renderCell: (params: GridCellParams) => (
					<IconButton
						aria-label="delete"
						onClick={() => {
							if (window.confirm("Are you sure you want to delete this car?")) {
								mutate(params.row._links.car.href);
							}
						}}
						color="error"
					>
						<DeleteIcon fontSize="small" />
					</IconButton>
				),
			},
		);
	}

	// STEP 1 (edit A): ask for isLoading and isError instead of error and isSuccess
	const { data, error, isLoading, isError } = useQuery({
		queryKey: ["cars"],
		queryFn: getCars,
		retry: (failureCount, err) => {
			const status = httpStatus(err);
			return status !== 401 && status !== 403 && failureCount < 2;
		},
	});

	const { mutate } = useMutation(deleteCar, {
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["cars"] });
			setOpen(true);
		},
		onError: (error) => {
			console.log(error);
		},
	});

	// STEP 1 (edit B): check "still loading?" first, then "failed?", then show the grid
	if (isLoading) {
		return <span>Loading...</span>;
	}

	if (isError) {
		const status = httpStatus(error);
		return (
			<Alert severity="error" sx={{ mt: 2 }}>
				Error when fetching cars
				{status ? ` (server responded ${status})` : " (could not reach the server)"}
			</Alert>
		);
	}

	return (
		<>
			<AddCar />
			<DataGrid
				rows={data ?? []}
				columns={columns}
				getRowId={(row) => row._links.self.href}
				disableRowSelectionOnClick={true}
				showToolbar
			/>
			<Snackbar
				open={open}
				autoHideDuration={2000}
				onClose={() => {
					setOpen(false);
				}}
				message="Car Deleted"
			/>
		</>
	);
}

export default Carlist;
