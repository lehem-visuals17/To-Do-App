import { Home, Clock3, CheckCircle2, Settings, Menu } from "lucide-react";
import { NavLink } from "react-router-dom";
import { Button, DatePicker, Space } from "antd";
export default function Sidebar({ sideBarOpen, setSideBarOpen }) {
	const links = [
		{
			name: "Home",
			path: "/",
			icon: <Home size={22} />,
		},
		{
			name: "Today",
			path: "/today",
			icon: <Home size={22} />,
		},
		{
			name: "Upcoming",
			path: "/upcoming",
			icon: <Clock3 size={22} />,
		},
		{
			name: "Completed",
			path: "/completed",
			icon: <CheckCircle2 size={22} />,
		},
		{
			name: "Settings",
			path: "/settings",
			icon: <Settings size={22} />,
		},
	];

	return (
		<aside
			className={`
        bg-white
        border-r border-amber-200
        h-screen
        transition-all duration-300
        overflow-hidden
        ${sideBarOpen ? "w-80" : "w-16"}
      `}
		>
			<div
				className={`
          flex items-center py-5
          ${sideBarOpen ? "px-4 gap-3" : "justify-center"}
        `}
			>
				<Menu
					size={25}
					className='cursor-pointer text-amber-900'
					onClick={() => setSideBarOpen(!sideBarOpen)}
				/>

				{sideBarOpen && (
					<h1 className='text-xl md:text-2xl font-editorial text-amber-900'>
						All Tasks
					</h1>
				)}
			</div>

			<div className='mt-5 px-2'>
				{links.map((link) => (
					<NavLink
						key={link.path}
						to={link.path}
						className={({ isActive }) => `
              flex items-center
              ${sideBarOpen ? "gap-3 px-3" : "justify-center"}
              w-full mb-5 rounded-2xl p-2
              transition hover:scale-105
              text-amber-900

              ${isActive ? "bg-amber-900/30 text-white" : ""}
            `}
					>
						{link.icon}

						{sideBarOpen && <span>{link.name}</span>}
					</NavLink>
				))}
			</div>
		</aside>
	);
}
