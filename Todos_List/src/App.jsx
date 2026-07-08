import CssBaseline from "@mui/material/CssBaseline";
import TodoList from "./List";
import Box from "@mui/material/Box";

function App() {
	return (
		<Box
			sx={{
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				flexDirection: "column",
				m: 3,
			}}>
			<h1>Todos...</h1>
			<CssBaseline />
			<TodoList />
		</Box>
	);
}

export default App;
