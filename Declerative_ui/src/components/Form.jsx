import React, { useState } from 'react';

// Visual states: 'idle' | 'loading' | 'success' | 'error'
const initialState = { status: 'idle', error: '', user: '', username: '', password: '' };

export default function Form() {
	const [state, setState] = useState(initialState);
	const { status, error, user, username, password } = state;

	const setField = (field, value) => setState((s) => ({ ...s, [field]: value }));

	const handleSubmit = async (e) => {
		e.preventDefault();
		// mark loading and clear inputs immediately
		setState((s) => ({ ...s, status: 'loading', error: '', username: '', password: '' }));

		// simulate async request
		await new Promise((r) => setTimeout(r, 700));

		// demo success condition — `username` is from closure (value at submit time)
		if (username.trim() === 'user' && password === 'pass') {
			setState((s) => ({ ...s, status: 'success', error: '', user: username, username: '', password: '' }));
		} else {
			setState((s) => ({ ...s, status: 'error', error: 'Invalid username or password', user: '', username: '', password: '' }));
		}
	};

	const handleReset = () => setState(initialState);

	const isLoading = status === 'loading';

	return (
		<div style={{ maxWidth: 360, margin: '1rem auto', fontFamily: 'Arial, sans-serif' }}>
			{status === 'success' ? (
				<div>
					<h2>Welcome, {user}!</h2>
					<p>You are now logged in.</p>
					<button onClick={handleReset} disabled={isLoading}>Log out</button>
				</div>
			) : (
				<form onSubmit={handleSubmit} aria-busy={isLoading}>
					<h2>Login</h2>

					<div style={{ marginBottom: 8 }}>
						<label style={{ display: 'block', fontSize: 14 }}>Username</label>
						<input
							name="username"
							value={username}
							onChange={(e) => setField('username', e.target.value)}
							disabled={isLoading}
							autoComplete="username"
						/>
					</div>

					<div style={{ marginBottom: 12 }}>
						<label style={{ display: 'block', fontSize: 14 }}>Password</label>
						<input
							name="password"
							type="password"
							value={password}
							onChange={(e) => setField('password', e.target.value)}
							disabled={isLoading}
							autoComplete="current-password"
						/>
					</div>

					{status === 'error' && (
						<div role="alert" style={{ color: 'crimson', marginBottom: 8 }}>{error}</div>
					)}

					<button
						type="submit"
						disabled={isLoading || username.trim() === '' || password === ''}
					>
						{isLoading ? 'Logging in…' : 'Login'}
					</button>
				</form>
			)}
		</div>
	);
}

