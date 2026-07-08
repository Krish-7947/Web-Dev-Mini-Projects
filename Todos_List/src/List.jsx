import { useState } from "react";
// import { v4 as uuid } from "uuid";

import List from "@mui/material/List";

import Item from "./Item";

const seed_todos = [
	{ id: 1, text: "Read", completed: true },
	{ id: 2, text: "Write", completed: true },
	{ id: 3, text: "Walk", completed: false },
	{ id: 4, text: "Run", completed: false },
];

export default function TodoList() {
	const [todos, setTodos] = useState(seed_todos);

	const removeTodo = (id) => {
		setTodos((oldTodos) => oldTodos.filter((todo) => todo.id != id));
	};

	const toggleCheckBox = (id) => {
		setTodos((oldTodos) =>
			oldTodos.map((todo) => {
				if (todo.id === id) {
					return { ...todo, completed: !todo.completed };
				}
				return todo;
			}),
		);
	};

	return (
		<List
			sx={{ width: "100%", maxWidth: 360, bgcolor: "background.paper" }}>
			{todos.map((todo) => (
				<Item
					todo={todo}
					key={todo.id}
					removeTodo={() => removeTodo(todo.id)}
					toggleCheckBox={() => toggleCheckBox(todo.id)}
				/>
			))}
		</List>
	);
}
