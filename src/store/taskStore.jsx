import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useTaskStore = create(
	persist(
		(set) => ({
			tasks: [],

			addTask: (task) =>
				set((state) => ({
					tasks: [...state.tasks, task],
				})),
		}),
		{
			name: "tasks",
		},
	),
);
