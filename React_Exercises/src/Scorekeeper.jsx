import { useState } from "react";
export default function Scorekeeper({ playernum = 3, target = 10 }) {
	const [playerScores, setPlayerScore] = useState(
		new Array(playernum).fill(0),
	);
	const increaseScore = (index) => {
		setPlayerScore((oldPlayerScores) =>
			oldPlayerScores.map((p, i) => {
				if (i === index) {
					return p + 1;
				} else return p;
			}),
		);
	};
	const Reset = () => {
		setPlayerScore(new Array(playernum).fill(0));
	};
	return (
		<div>
			<ul>
				{playerScores.map((p, i) => {
					return (
						<li key={i}>
							Player {i + 1} : {p}
							<button
								style={{
									marginLeft: "10px",
									marginRight: "10px",
								}}
								onClick={() => increaseScore(i)}>
								+1
							</button>
							{p >= target ? "Winner!!!" : ""}
						</li>
					);
				})}
			</ul>
			<button onClick={Reset}>Reset</button>
		</div>
	);
}
