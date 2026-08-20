import { Form, Input, Button, Checkbox } from "antd";
import { useNavigate } from "react-router-dom";
export default function Login() {
	const navigate = useNavigate();
	const handleLogin = () => {
		localStorage.setItem("isAuthenticated", "true");
		navigate("/");
	};
	return (
		<div classname='min-h-screen flex items-center justify-center'>
			<div classname='text-center'>
				<h1 classname='text-3xl font-semibold mb-5'>LOgin</h1>

				<button
					onClick={handleLogin}
					className='px-5 py-2 bg-amber-800 text-white rounded-lg'
				>
					Login
				</button>
			</div>
		</div>
	);
}
