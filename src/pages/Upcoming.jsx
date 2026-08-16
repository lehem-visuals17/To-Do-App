import TaskCard from "../components/TaskCard";
import { useTask } from "../context/TaskContent";

export default function Upcoming() {
	const today = new Date();
	today.setHours(0, 0, 0, 0);
	const { tasks, toggleTask, deleteTask, editTask, search } = useTask();

	const searchedTasks = tasks.filter((task) =>
		task.text.toLowerCase().includes(search.toLowerCase()),
	);

	const upcomingTasks = searchedTasks.filter((task) => {
		if (task.completed || !task.dueDate) return false;

		const today = new Date();
		const dueDate = new Date(task.dueDate);

		today.setHours(0, 0, 0, 0);
		dueDate.setHours(0, 0, 0, 0);

		return dueDate !== today;
	});

	return (
		<div>
			<h2 className='text-2xl font-editorial mt-10 mb-4 text-center'>
				Upcoming Tasks
			</h2>

			<div className='bg-amber-800/10 rounded-2xl p-4 space-y-4'>
				{upcomingTasks.length === 0 ? (
					<p className='text-center text-gray-500'>No upcoming tasks.</p>
				) : (
					upcomingTasks.map((task) => (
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
