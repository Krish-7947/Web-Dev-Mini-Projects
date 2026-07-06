import { useState } from "react";

export default function ColorBox({ Colors }) {
	const [color, setColor] = useState(
		Colors[Math.floor(Math.random() * Colors.length)],
	);
	function changeColor() {
		setColor(Colors[Math.floor(Math.random() * Colors.length)]);
	}
	const styles = {
		backgroundColor: color,
		width: "20%",
		height: "20%",
	};
	return <div style={styles} onClick={changeColor}></div>;
}
