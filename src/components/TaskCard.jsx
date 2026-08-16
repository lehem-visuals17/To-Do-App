import {
	Circle,
	CheckCircle2,
	CalendarDays,
	Trash2,
	Pencil,
	TriangleAlert,
	Info,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function TaskCard({ task, toggleTask, deleteTask, editTask }) {
	const today = new Date();
	const dueDate = task.dueDate ? new Date(task.dueDate) : null;
	const navigate = useNavigate();
	today.setHours(0, 0, 0, 0);

	if (dueDate) {
		dueDate.setHours(0, 0, 0, 0);
	}

	const overdue = dueDate && dueDate < today && !task.completed;
	return (
		<div className='flex justify-center items-center'>
			<div
				className='mt-5 flex bg-white 
    rounded-xl shadow-sm border border-neutral-200 p-4 pb-1 hover:shadow-md 
    transition w-120 lg:w-200'
			>
				<div className='flex gap-4 w-full '>
					{task.completed ? (
						<CheckCircle2
							onClick={() => toggleTask(task.id)}
							className='h-6 w-6 text-green-500 cursor-pointer'
						/>
					) : (
						<Circle
							onClick={() => toggleTask(task.id)}
							className='h-6 w-6 text-gray-400 cursor-pointer hover:text-green-500 transition'
						/>
					)}

					<div>
						<h3
							className={`font-semibold ${
								task.completed
									? "line-through text-gray-400"
									: "text-neutral-800"
							}`}
						>
							{task.text}
						</h3>

						{task.dueDate && (
							<div className='flex items-center gap-2 mt-2'>
								<p
									className={`text-[10px] border rounded-2xl
      flex items-center gap-2 p-1
      ${
				overdue
					? "text-red-700 border-red-300 bg-red-50"
					: "text-amber-900/50 border-amber-900/80 bg-[rgba(251,243,237,0.92)]"
			}`}
								>
									<CalendarDays className='h-4 w-4' />

									{new Date(task.dueDate).toLocaleString("en-GB", {
										day: "numeric",
										month: "short",
										year: "numeric",
										hour: "2-digit",
										minute: "2-digit",
									})}
								</p>

								{overdue && (
									<span
										className='text-xs font-semibold text-red-600 flex 
									justify-center items-center'
									>
										<TriangleAlert size={15} /> Overdue
									</span>
								)}
							</div>
						)}
					</div>

					<div className='ml-auto flex gap-2'>
						<div className='relative group inline-block'>
							<button
								onClick={() => editTask(task)}
								className='p-2 rounded-full hover:bg-amber-100 tansition'
							>
								<Pencil className='w-5 h-5 text-amber-700' />
							</button>
							<div
								className='absolute bottom-full left-1/2 -translate-x-1/2
							 mb-2 px-2.5 py-1.5  text-xsbg-slate-900 text-xs bg-slate-900 text-xs text-white rounded-md whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none shadow-md z-10'
							>
								Edit the task
								<div
									className='absolute top-full left-1/2 -translate-x-1/2 
								border-4 border-transparent border-t-slate-900'
								/>
							</div>
						</div>

						<div className='relative group inline-block'>
							<button
								onClick={() => deleteTask(task.id)}
								className='p-2 rounded-full hover:bg-amber-100
							 transition'
							>
								<Trash2 className='w-5 h-5 text-amber-700' />
							</button>
							<div className='absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-slate-900 text-xs text-white rounded-md whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none shadow-md z-10'>
								Delte the task
								<div className='absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900' />
							</div>
						</div>

						<div className='relative group inline-block'>
							<button
								onClick={() => navigate(`/task/${task.id}`)}
								className='p-2 rounded-full hover:bg-amber-100 transition'
								aria-label='View task details, due dates, and notes'
							>
								<Info className='w-5 h-5 text-amber-700' />
							</button>

							<div className='absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-slate-900 text-xs text-white rounded-md whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none shadow-md z-10'>
								View details
								<div className='absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900' />
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
