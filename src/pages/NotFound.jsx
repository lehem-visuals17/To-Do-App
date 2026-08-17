import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
	return (
		<main className='flex min-h-screen flex-col items-center justify-center bg-[#FAF7F2] px-6 text-center select-none animate-fade-in'>
			<div className='max-w-md w-full flex flex-col items-center'>
				{/* Large 404 Background Text Container */}
				<div className='relative flex items-center justify-center w-full mb-12'>
					<h1 className='text-[140px] font-light tracking-tight text-[#EBE5DB] font-serif leading-none'>
						404
					</h1>
					{/* Overlay italic text */}
					<span className='absolute bottom-1 text-2xl font-normal italic tracking-wide text-[#8C8273] font-serif bg-[#FAF7F2] px-4 whitespace-nowrap'>
						page not found
					</span>
				</div>

				{/* Decorative Divider */}
				<hr className='w-12 border-[#D9D3C7] mb-8' />

				{/* Description Paragraph */}
				<p className='text-[#8C8273] text-[15px] font-normal leading-relaxed tracking-wide mb-10 max-w-sm'>
					This page doesn't exist. Perhaps it was deleted, or the URL is
					mistaken.
				</p>

				{/*px-4 py-2 text-sm font-medium  
       transition-all hover:bg-amber-900/10 active:scale-95*/}
				<Link
					to='/'
					className='group inline-flex items-center justify-center
           gap-2  bg-transparent text-amber-800/60 text-[11px] font-semibold 
           tracking-[0.2em] uppercase px-8 py-4 rounded-sm transition-all
            duration-300 hover:text-amber-800 hover:shadow-md active:scale-98'
				>
					<ArrowLeft className='h-3 w-3 transition-transform duration-300 group-hover:-translate-x-1' />
					<span>Go to Home</span>
				</Link>
			</div>
		</main>
	);
}
