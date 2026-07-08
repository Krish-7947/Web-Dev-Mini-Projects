import "./App.css";
import ColorGrid from "./ColorGrid";
import Scorekeeper from "./Scorekeeper";

function App() {
	// return <ColorGrid />;
	return <Scorekeeper playernum={10} target={6} />;
	// <Scorekeeper />;
}

export default App;
