import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [error, setError] = useState("");

	const navigate = useNavigate();

	const handleSubmit = (e) => {
		e.preventDefault();

		if (password !== confirmPassword) {
			setError("Passwords do not match.");
			return;
		}

		// Temporary frontend signup
		localStorage.setItem(
			"user",
			JSON.stringify({
				name,
				email,
			}),
		);

		localStorage.setItem("isLoggedIn", "true");

		navigate("/login");
	};

	return (
		<div className='min-h-screen flex items-center justify-center  bg-amber-800/10 rounded-2xl py-8'>
			<div className='w-full max-w-md rounded-2xl shadow-xl p-8'>
				<h1 className='text-3xl font-bold text-center'>Create Account</h1>

				<p className='text-center text-gray-500 mt-2'>
					Create your account to get started
				</p>

				<form onSubmit={handleSubmit} className='mt-8 space-y-5'>
					{/* Name */}
					<div>
						<label className='block mb-2 font-medium'>Name</label>

						<input
							type='text'
							value={name}
							onChange={(e) => setName(e.target.value)}
							placeholder='Your name'
							className='w-full border text-amber-800/60 bg-white rounded-lg px-4 py-3 outline-none 
              focus:ring-1 focus:ring-amber-500/30 border-amber-800/50'
							required
						/>
					</div>

					{/* Email */}
					<div>
						<label className='block mb-2 font-medium'>Email</label>

						<input
							type='email'
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							placeholder='you@example.com'
							className='w-full border text-amber-800/60 bg-white rounded-lg px-4 py-3 outline-none 
              focus:ring-1 focus:ring-amber-500/30 border-amber-800/50'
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
							placeholder='Create a password'
							className='w-full border text-amber-800/60 bg-white rounded-lg px-4 py-3 
              outline-none focus:ring-1 focus:ring-amber-500/30 border-amber-800/50'
							required
						/>
					</div>

					{/* Confirm password */}
					<div>
						<label className='block mb-2 font-medium'>Confirm Password</label>

						<input
							type='password'
							value={confirmPassword}
							onChange={(e) => setConfirmPassword(e.target.value)}
							placeholder='Confirm your password'
							className='w-full border text-amber-800/60 bg-white rounded-lg px-4 py-3 
              outline-none focus:ring-1 focus:ring-amber-500/30 border-amber-800/50'
							required
						/>
					</div>

					{error && <p className='text-red-500 text-sm'>{error}</p>}

					<button
						type='submit'
						className='w-full bg-amber-700 text-white py-3
             rounded-lg font-semibold hover:bg-amber-800 
             transition'
					>
						Create Account
					</button>
				</form>

				<p className='text-center text-gray-500 mt-6'>
					Already have an account?{" "}
					<Link
						to='/login'
						className='text-amber-700 font-semibold hover:underline'
					>
						Login
					</Link>
				</p>
			</div>
		</div>
	);
}
