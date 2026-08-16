import TaskCard from "../components/TaskCard";
import { Button, DatePicker, Space } from "antd";
import { useTask } from "../context/TaskContent";
export default function Home() {
	const {
		tasks,

		toggleTask,
		deleteTask,
		editTask,
		search,
	} = useTask();

	const filteredTasks = tasks.filter((task) =>
		task.text.toLowerCase().includes(search.toLowerCase()),
	);

	return (
		<div>
			<h2 className='text-2xl font-editorial mt-10 mb-4 text-center'>
				All Tasks
			</h2>

			<div className='bg-amber-800/10 rounded-2xl p-4 space-y-4'>
				{filteredTasks.length === 0 ? (
					<p className='text-center text-gray-500'>No tasks yet.</p>
				) : (
					filteredTasks.map((task) => (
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
