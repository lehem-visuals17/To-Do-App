import { createContext, useContext, useState, useEffect } from "react";

const TaskContext = createContext();

export function TaskProvider({ children }) {
	const [taskText, setTaskText] = useState("");
	const [tasks, setTasks] = useState(() => {
		const savedTasks = localStorage.getItem("tasks");
		return savedTasks ? JSON.parse(savedTasks) : [];
	});
	const [dueDate, setDueDate] = useState(null);
	const [search, setSearch] = useState("");
	const [startEditing, setEditTask] = useState(null);
	const [showDeleteDialog, setDeleteDialog] = useState(false);
	const [taskToDelete, setTaskToDelete] = useState(null);

	useEffect(() => {
		localStorage.setItem("tasks", JSON.stringify(tasks));
	}, [tasks]);
	const handleSubmit = (e) => {
		e.preventDefault();
		addTask();
	};

	const value = {
		taskText,
		setTaskText,

		tasks,
		setTasks,

		dueDate,
		setDueDate,

		search,
		setSearch,

		startEditing,
		setEditTask,

		addTask,
		handleSubmit,

		toggleTask,
		deleteTask,
		confirmDelete,
		cancelButton,
		editTask,

		showDeleteDialog,
		setDeleteDialog,

		taskToDelete,
		setTaskToDelete,
	};

	function addTask() {
		if (taskText.trim() === "") return;

		if (startEditing) {
			setTasks(
				tasks.map((task) =>
					task.id === startEditing.id
						? {
								...task,
								text: taskText,
								dueDate,
							}
						: task,
				),
			);

			setEditTask(null);
		} else {
			setTasks([
				...tasks,
				{
					id: Date.now(),
					text: taskText,
					completed: false,
					dueDate,
				},
			]);
		}

		setTaskText("");
		setDueDate(null);
	}

	function toggleTask(id) {
		const updatedTask = tasks.map((task) =>
			task.id === id ? { ...task, completed: !task.completed } : task,
		);
		setTasks(updatedTask);
	}

	function editTask(task) {
		setEditTask(task);
		setTaskText(task.text);
		setDueDate(task.dueDate ? new Date(task.dueDate) : null);
	}

	function deleteTask(id) {
		setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
	}

	function confirmDelete() {
		setTasks(tasks.filter((task) => task.id !== taskToDelete));

		setDeleteDialog(false);
		setTaskToDelete(null);
	}

	function cancelButton() {
		setDeleteDialog(false);
		setTaskToDelete(null);
	}
	return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTask() {
	return useContext(TaskContext);
}
