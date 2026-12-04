import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const result = onLogin(email.trim(), password);
    if (!result.success) {
      setError(result.message);
      return;
    }
    navigate('/dashboard');
  };

  const handleDemoFill = () => {
    setEmail('aarav@example.com');
    setPassword('password123');
    setError('');
  };

  return (
    <div className="card form-card">
      <h1 className="form-title">Welcome Back</h1>
      <p className="form-subtitle">
        Sign in to create discussions, post comments, and manage your profile.
      </p>

      <div className="alert alert-info">
        <strong>Demo Account:</strong> aarav@example.com / password123{' '}
        <button
          type="button"
          className="text-link"
          style={{ background: 'none', border: 'none', padding: 0 }}
          onClick={handleDemoFill}
        >
          (Fill Demo)
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="login-email" className="form-label">
            Email Address
          </label>
          <input
            id="login-email"
            type="email"
            className="form-control"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="login-password" className="form-label">
            Password
          </label>
          <input
            id="login-password"
            type="password"
            className="form-control"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary btn-block">
          Login
        </button>
      </form>

      <p className="form-footer">
        Don&apos;t have an account?{' '}
        <Link to="/register" className="text-link">
          Register here
        </Link>
      </p>
    </div>
  );
}

export default LoginPage;
