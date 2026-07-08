import { useState, useEffect } from "react";
import { v4 as uuid } from "uuid";

import List from "@mui/material/List";
import Item from "./Item";
import TodoForm from "./TodoForm";

const getData = () => {
	const data = JSON.parse(localStorage.getItem("todos"));
	if (!data) return [];
	return data;
};

export default function TodoList() {
	const [todos, setTodos] = useState(getData());

	useEffect(() => {
		localStorage.setItem("todos", JSON.stringify(todos));
	}, [todos]);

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

	const addTodo = (text) => {
		setTodos((oldTodos) => [
			...oldTodos,
			{ id: uuid(), text: text, completed: false },
		]);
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
			<TodoForm addTodo={addTodo} />
		</List>
	);
}
