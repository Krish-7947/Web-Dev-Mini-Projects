import ListItem from "@mui/material/ListItem";
import TextField from "@mui/material/TextField";
import AddIcon from "@mui/icons-material/Add";
import InputAdornment from "@mui/material/InputAdornment";
import { useState } from "react";
import IconButton from "@mui/material/IconButton";

export default function TodoForm({ addTodo }) {
	const [text, setText] = useState("");
	const handleInput = (event) => {
		setText(() => event.target.value);
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		addTodo(text);
		setText("");
	};

	return (
		<ListItem>
			<form onSubmit={handleSubmit}>
				<TextField
					id="outlined-basic"
					label="Add a todo"
					variant="outlined"
					value={text}
					onChange={handleInput}
					slotProps={{
						input: {
							endAdornment: (
								<InputAdornment position="end">
									<IconButton type="submit">
										<AddIcon />
									</IconButton>
								</InputAdornment>
							),
						},
					}}
				/>
			</form>
		</ListItem>
	);
}
