import { Link, Outlet } from "react-router-dom";
export default function Settings() {
	return (
		<div className='mt-10 p-5 '>
			<h2 className='text-2xl font-editorial mt-5 mb-4 text-center'>
				Settings
			</h2>
			<div className='flex justify-center gap-4 mt-6 border-b pb-3'>
				<Link
					to='profile'
					className='text-amber-700 hover:bg-amber-900/10 hover:scale-102
				bg-white border border-r p-2 rounded-2xl w-25 text-center text-lg'
				>
					Profile
				</Link>

				<Link
					to='preferences'
					className='bg-white border border-r p-2 rounded-2xl w-30 text-center text-lg
				text-amber-700 hover:bg-amber-900/10 hover:scale-102'
				>
					Preferences
				</Link>
			</div>

			<Outlet />
		</div>
	);
}
