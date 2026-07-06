import ColorBox from "./ColorBox";
export default function ColorGrid() {
	const Colors = [
		"red",
		"green",
		"blue",
		"yellow",
		"orange",
		"purple",
		"pink",
		"brown",
		"black",
		"white",
		"gray",
		"silver",
		"gold",
		"cyan",
		"magenta",
		"lime",
		"teal",
		"navy",
		"maroon",
		"olive",
		"aqua",
		"coral",
		"crimson",
		"indigo",
		"khaki",
		"lavender",
		"orchid",
		"plum",
		"salmon",
		"tan",
		"tomato",
		"turquoise",
		"violet",
		"wheat",
		"beige",
		"chocolate",
		"darkblue",
		"darkgreen",
		"darkorange",
		"darkred",
		"deeppink",
		"deepskyblue",
		"dodgerblue",
		"firebrick",
		"forestgreen",
		"fuchsia",
		"hotpink",
		"ivory",
		"lightblue",
		"lightcoral",
		"lightgreen",
		"lightsalmon",
		"lightseagreen",
		"lightskyblue",
		"lightsteelblue",
		"mediumaquamarine",
		"mediumorchid",
		"mediumpurple",
		"mediumseagreen",
		"mediumslateblue",
		"midnightblue",
		"mintcream",
		"mistyrose",
		"moccasin",
		"navajowhite",
		"oldlace",
		"peachpuff",
		"peru",
		"powderblue",
		"rosybrown",
		"royalblue",
		"sandybrown",
		"seagreen",
		"skyblue",
		"slateblue",
		"springgreen",
		"steelblue",
		"thistle",
		"yellowgreen",
	];

	const styles = {
		width: "300px",
		height: "300px",
		display: "flex",
		flexWrap: "wrap",
	};

	return (
		<div style={styles}>
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
			<ColorBox Colors={Colors} />
		</div>
	);
}
