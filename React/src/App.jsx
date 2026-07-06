import { useState } from "react";
import "./App.css";
import ColorGrid from "./ColorGrid";

function App() {
	const [count, setCount] = useState(0);

	return <ColorGrid />;
}

export default App;
