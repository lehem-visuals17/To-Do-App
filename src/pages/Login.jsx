import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const navigate = useNavigate();

	const handleSubmit = (e) => {
		e.preventDefault();

		// Temporary frontend login
		if (email && password) {
			localStorage.setItem("isLoggedIn", "true");

			navigate("/");
		}
	};

	return (
		<div
			className='min-h-screen flex items-center justify-center
			 bg-amber-800/10 rounded-2xl
		 px-4'
		>
			<div
				className='w-full max-w-md  rounded-2xl shadow-xl
			 p-8'
			>
				<h1 className='text-3xl font-bold text-center'>Welcome Back</h1>

				<p className='text-center text-gray-500 mt-2'>Login to your account</p>

				<form onSubmit={handleSubmit} className='mt-8 space-y-5'>
					{/* Email */}
					<div>
						<label className='block mb-2 font-medium'>Email</label>

						<input
							type='email'
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							placeholder='you@example.com'
							className='w-full  px-4 py-2 text-sm 
							font-medium text-amber-800/60  transition-all border border-r
							  rounded-lg  outline-none focus:ring-2
							  focus:ring-amber-100/20 bg-white'
							required
						/>
					</div>

					{/* Password */}
					<div>
						<label className='block mb-2 font-medium'>Password</label>

						<input
							type='password'
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							placeholder='Enter your password'
							className='w-full bg-white px-4 py-2 text-sm 
							font-medium text-amber-800/60  transition-all border border-r
							  rounded-lg  outline-none focus:ring-2
							  focus:ring-amber-100/20'
							required
						/>
						<p
							className='text-sm text-amber-800/60 hover:text-amber-800 
						cursor-pointer mt-2 flex justify-end underline'
						>
							Forget password?
						</p>
					</div>

					<button
						type='submit'
						className='w-full bg-amber-700 text-white py-3 rounded-lg font-semibold hover:bg-amber-800 transition'
					>
						Login
					</button>
					<p>
						Don't have an account?{" "}
						<Link
							to='/signup'
							className='text-amber-800/60 hover:text-amber-800 underline'
						>
							Sign up
						</Link>
					</p>
				</form>
			</div>
		</div>
	);
}
