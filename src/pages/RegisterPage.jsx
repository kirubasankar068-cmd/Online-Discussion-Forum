import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function RegisterPage({ onRegister }) {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [bio, setBio] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const result = onRegister({
      name: name.trim(),
      username: username.trim().toLowerCase(),
      email: email.trim().toLowerCase(),
      password,
      bio: bio.trim(),
    });

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate('/dashboard');
  };

  return (
    <div className="card form-card">
      <h1 className="form-title">Create an Account</h1>
      <p className="form-subtitle">
        Join ForumHub to start discussions and connect with the community.
      </p>

      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="reg-name" className="form-label">
            Full Name
          </label>
          <input
            id="reg-name"
            type="text"
            className="form-control"
            placeholder="e.g. Priya Verma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reg-username" className="form-label">
            Username
          </label>
          <input
            id="reg-username"
            type="text"
            className="form-control"
            placeholder="e.g. priya_v"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reg-email" className="form-label">
            Email Address
          </label>
          <input
            id="reg-email"
            type="email"
            className="form-control"
            placeholder="priya@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reg-bio" className="form-label">
            Short Bio (optional)
          </label>
          <input
            id="reg-bio"
            type="text"
            className="form-control"
            placeholder="Tell us what you are interested in..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="reg-password" className="form-label">
            Password
          </label>
          <input
            id="reg-password"
            type="password"
            className="form-control"
            placeholder="At least 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reg-confirm" className="form-label">
            Confirm Password
          </label>
          <input
            id="reg-confirm"
            type="password"
            className="form-control"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary btn-block">
          Register
        </button>
      </form>

      <p className="form-footer">
        Already have an account?{' '}
        <Link to="/login" className="text-link">
          Login here
        </Link>
      </p>
    </div>
  );
}

export default RegisterPage;
