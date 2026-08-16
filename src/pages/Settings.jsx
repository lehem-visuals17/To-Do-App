import { Button } from "antd";
export default function Settings() {
	return (
		<div className='mt-10 p-5'>
			<h2 className='text-2xl font-editorial mb-6 text-center'>Settings</h2>

			<div
				className='bg-white rounded-2xl shadow p-6 space-y-4 flex 
			 gap-5 itens-center justify-center'
			>
				{" "}
				<button
					className='mt-2 w-30 flex items-center gap-1.5 text-rounded-lg
       bg-transparent px-4 py-2 text-sm font-medium text-amber-800/60 
      hover:bg-amber-900/10 active:scale-95 
       h-10 border rounded-xl transition hover:scale-105'
				>
					Reset Board
				</button>
				<button
					className='mt-2  flex items-center gap-1.5 text-rounded-lg
       bg-transparent px-4 py-2 text-sm font-medium text-amber-800/60 
      hover:bg-amber-900/10 transition hover:scale-105
       h-10 w-50 border rounded-xl'
				>
					Reset Completed Tasks
				</button>
			</div>
		</div>
	);
}
