import { useTaskStore } from "../store/taskStore";

export default function ZustandTest() {
	const tasks = useTaskStore((state) => state.tasks);
	const addTask = useTaskStore((state) => state.addTask);

	const handleAdd = () => {
		addTask({
			id: Date.now(),
			text: "Learn Zustand",
			completed: false,
			dueDate: null,
		});
	};

	return (
		<div className='p-6'>
			<button
				onClick={handleAdd}
				className='px-4 py-2 bg-amber-700 text-white rounded-lg'
			>
				Add Test Task
			</button>

			<div className='mt-5'>
				{tasks.map((task) => (
					<p key={task.id}>{task.text}</p>
				))}
			</div>
		</div>
	);
}
