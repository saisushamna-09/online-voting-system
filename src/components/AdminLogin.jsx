import React, { useState } from 'react';
import { useVoting } from '../context/VotingContext';
import '../styles/auth.css';

const AdminLogin = ({ onSuccess }) => {
  const { loginAdmin } = useVoting();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.username.trim()) {
      setError('Username is required');
      return;
    }

    if (!formData.password) {
      setError('Password is required');
      return;
    }

    const success = loginAdmin(formData.username, formData.password);
    if (success) {
      onSuccess && onSuccess();
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>🔐 Admin Login</h2>
        <p className="auth-subtitle">Admin panel access</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleChange}
              className={error ? 'error' : ''}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              className={error ? 'error' : ''}
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="btn btn-primary">
            Login
          </button>
        </form>

        <div className="test-credentials">
          <p className="demo-text">Demo Admin Login:</p>
          <p>Username: <code>admin</code></p>
          <p>Password: <code>admin123</code></p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
