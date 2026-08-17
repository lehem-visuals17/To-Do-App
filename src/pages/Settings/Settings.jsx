import { Link, Outlet } from "react-router-dom";
export default function Settings() {
	return (
		<div className='mt-10 p-5'>
			<h2 className='text-2xl font-editorial mb-6 text-center'>Settings</h2>
			<div className='flex gap-4 mt-6 border-b pb-3'>
				<Link to='profile' className='text-amber-700 hover:text-amber-900'>
					Profile
				</Link>

				<Link to='preferences' className='text-amber-700 hover:text-amber-900'>
					Preferences
				</Link>
			</div>

			<Outlet />
		</div>
	);
}
