import { useParams, Link, useNavigate } from "react-router-dom";
import { useTask } from "../context/TaskContent";
import { ArrowLeft } from "lucide-react";

export default function TaskDetails() {
	const { id } = useParams();
	const navigate = useNavigate();
	const { tasks, toggleTask, deleteTask, editTask } = useTask();
	const task = tasks.find((task) => String(task.id) === id);
	if (!task) {
		return (
			<div className='p-6'>
				<h1 className='text-2xl font-bold'>Task not found</h1>

				<button
					onClick={() => navigate(-1)}
					className='bg-amber-500 hover:bg-amber-600 text-white py-2 px-4 rounded'
				>
					<ArrowLeft />
				</button>
			</div>
		);
	}

	const handleDelete = () => {
		deleteTask(task.id);
		navigate("/");
	};
	const handleEdit = () => {
		editTask(task);
		navigate("/");
	};

	return (
		<div
			className=' text-2xl font-editorial mt-10 mb-4 bg-amber-800/10
		p-5 rounded-2xl shadow-2xl hover:transition-all hover:scale-102 w-full lg:w-2/3'
		>
			<div className='bg-white p-3 rounded-2xl'>
				<h1 className='text-2xl font-semi-bold flex gap-2'>
					<button
						onClick={() => navigate(-1)}
						className='text-amber-800/60 rounded-full hover:bg-amber-100
							 transition'
					>
						<ArrowLeft />
					</button>
					<span className='text-amber-800/60'>{task.text}</span>
				</h1>
				<div className='mt-6'>
					<p className='flex gap-1 text-lg text-muted-foreground'>
						<h4>Due date:</h4>{" "}
						<span className='text-amber-800/60 font-extralight italic'>
							{task.dueDate
								? new Date(task.dueDate).toLocaleDateString()
								: "No due date"}
						</span>
					</p>
					<p className='text-lg text-muted-foreground flex gap-1 mt-1'>
						<h4>Status:</h4>
						<span className='text-amber-800/60  font-extralight italic'>
							{task.completed ? "Completed" : "Pending"}
						</span>
					</p>
				</div>
				<div className='flex gap-3 mt-8'>
					<button
						onClick={() => toggleTask(task.id)}
						className='px-4 py-2  bg-transparent  text-sm font-medium text-amber-800/60 
       transition-all hover:bg-amber-900/10 active:scale-95 
        border rounded-xl'
					>
						{task.completed ? "mark as incomplete" : "mark as complete"}
					</button>

					<button
						onClick={handleEdit}
						className='px-4 py-2  bg-transparent  text-sm font-medium text-amber-800/60 
       transition-all hover:bg-amber-900/10 active:scale-95 
        border rounded-xl'
					>
						Edit
					</button>

					<button
						onClick={handleDelete}
						className='px-4 py-2  bg-transparent  text-sm font-medium text-amber-800/60 
       transition-all hover:bg-amber-900/10 active:scale-95 
       border rounded-xl'
					>
						Delete
					</button>
				</div>
			</div>
		</div>
	);
}
