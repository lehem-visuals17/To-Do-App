import { useParams } from "react-router-dom";
export default function TaskDetails() {
	const { id } = useParams();

	return (
		<div className='p-10'>
			<h1>task details</h1>
			<p className='mt-4'>Task ID:{id}</p>
		</div>
	);
}
