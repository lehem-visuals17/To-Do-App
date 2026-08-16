import { useTask } from "../context/TaskContent";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/sidebar";
import Header from "../components/Header";
import SearchBar from "../components/searchBar";
import TaskForm from "../components/TaskForm";
import { useState } from "react";

function DashboardLayout() {
	const [sideBarOpen, setSideBarOpen] = useState(true);

	const {
		taskText,
		setTaskText,
		dueDate,
		setDueDate,
		handleSubmit,
		startEditing,
		search,
		setSearch,
	} = useTask();
	return (
		<div className='min-h-screen flex'>
			<Sidebar sideBarOpen={sideBarOpen} setSideBarOpen={setSideBarOpen} />
			<main className='flex flex-col flex-1'>
				<Header />
				<SearchBar search={search} setSearch={setSearch} />
				<TaskForm
					taskText={taskText}
					setTaskText={setTaskText}
					dueDate={dueDate}
					setDueDate={setDueDate}
					handleSubmit={handleSubmit}
					startEditing={startEditing}
				/>
				<div className='p-5'>
					{" "}
					<Outlet />
				</div>
			</main>
		</div>
	);
}
export default DashboardLayout;
