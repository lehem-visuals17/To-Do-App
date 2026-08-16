import TaskCard from "../components/TaskCard";
import { useTask } from "../context/TaskContent";
export default function Today() {
	const { tasks, toggleTask, deleteTask, editTask, search } = useTask();

	const searchedTasks = tasks.filter((task) =>
		task.text.toLowerCase().includes(search.toLowerCase()),
	);

	const today = new Date();
	today.setHours(0, 0, 0, 0);

	const todayTasks = searchedTasks.filter((task) => {
		if (!task.dueDate || task.completed) return false;

		const dueDate = new Date(task.dueDate);
		dueDate.setHours(0, 0, 0, 0);

		return dueDate.getTime() === today.getTime();
	});

	return (
		<div>
			<h2 className='text-2xl font-editorial mt-10 mb-4 text-center'>
				Today's Tasks
			</h2>

			<div className='bg-amber-800/10 rounded-2xl p-4 space-y-4'>
				{todayTasks.length === 0 ? (
					<p className='text-center text-gray-500'>No tasks for today.</p>
				) : (
					todayTasks.map((task) => (
						<TaskCard
							key={task.id}
							task={task}
							toggleTask={toggleTask}
							deleteTask={deleteTask}
							editTask={editTask}
						/>
					))
				)}
			</div>
		</div>
	);
}
