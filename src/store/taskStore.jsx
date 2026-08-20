import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useTaskStore = create(
	persist(
		(set) => ({
			tasks: [],

			// Add task
			addTask: (task) =>
				set((state) => ({
					tasks: [...state.tasks, task],
				})),

			// Complete / incomplete
			toggleTask: (id) =>
				set((state) => ({
					tasks: state.tasks.map((task) =>
						task.id === id
							? {
									...task,
									completed: !task.completed,
								}
							: task,
					),
				})),

			// Delete task
			deleteTask: (id) =>
				set((state) => ({
					tasks: state.tasks.filter((task) => task.id !== id),
				})),

			// Edit task
			editTask: (id, updatedData) =>
				set((state) => ({
					tasks: state.tasks.map((task) =>
						task.id === id
							? {
									...task,
									...updatedData,
								}
							: task,
					),
				})),
		}),
		{
			name: "tasks",
		},
	),
);
