import React, { useState } from 'react';
import { useVoting } from '../context/VotingContext';
import { validateAadharFormat } from '../data/mockData';
import '../styles/auth.css';

const VoterLogin = ({ onSwitchToRegister }) => {
  const { loginVoter } = useVoting();
  const [formData, setFormData] = useState({
    aadharNumber: '',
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
    
    if (!formData.aadharNumber.trim()) {
      setError('Aadhar number is required');
      return;
    }

    if (!validateAadharFormat(formData.aadharNumber)) {
      setError('Invalid Aadhar format (XXXX-XXXX-XXXX)');
      return;
    }

    if (!formData.password) {
      setError('Password is required');
      return;
    }

    loginVoter(formData.aadharNumber, formData.password);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>🗳️ Voter Login</h2>
        <p className="auth-subtitle">Login to your voting account</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="aadharNumber">Aadhar Number</label>
            <input
              type="text"
              id="aadharNumber"
              name="aadharNumber"
              placeholder="1234-5678-9012"
              value={formData.aadharNumber}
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
              placeholder="Enter your password"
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

        <div className="auth-footer">
          <p>
            New voter?{' '}
            <button className="link-btn" onClick={onSwitchToRegister}>
              Register here
            </button>
          </p>
        </div>

        <div className="test-credentials">
          <p className="demo-text">Demo Voter Login:</p>
          <p>Aadhar: <code>1234-5678-9012</code></p>
          <p>Password: <code>voter123</code></p>
        </div>
      </div>
    </div>
  );
};

export default VoterLogin;
