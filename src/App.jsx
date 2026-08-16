import { Routes, Route } from "react-router-dom";

import DashboardLayout from "./Layouts/DashboaedLayout";
import Home from "./pages/Home";
import Today from "./pages/Today";
import Upcoming from "./pages/Upcoming";
import Completed from "./pages/Completed";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import ProtectedRoute from "./routes/ProtectedRoute";
import TaskDetails from "./pages/Taskdetails";

function App() {
	return (
		<div>
			{/*	// add protected routes
			// add dynamic routes for tasks
			// add 404 page
			// add nested routes*/}
			<Routes>
				<Route path='/Login' element={<Login />} />
				<Route element={<ProtectedRoute />}>
					<Route element={<DashboardLayout />}>
						<Route path='/' element={<Home />} />

						<Route path='/today' element={<Today />} />

						<Route path='/upcoming' element={<Upcoming />} />

						<Route path='/completed' element={<Completed />} />

						<Route path='/settings' element={<Settings />} />
						<Route path='/task/:id' element={<TaskDetails />} />
					</Route>
				</Route>
			</Routes>
		</div>
	);
}

export default App;
