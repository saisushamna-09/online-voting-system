import React, { useState } from 'react';
import { useVoting } from '../context/VotingContext';
import VoterLogin from '../components/VoterLogin';
import VoterRegister from '../components/VoterRegister';
import AdminLogin from '../components/AdminLogin';
import '../styles/auth.css';

const AuthPage = ({ portalType, onBackToSelection }) => {
  const [authStep, setAuthStep] = useState('main'); // 'main', 'login', 'register'
  const { isAuthenticated } = useVoting();

  if (isAuthenticated) {
    return null; // App will handle routing to dashboard
  }

  if (portalType === 'voter') {
    if (authStep === 'login') {
      return (
        <VoterLogin
          onSwitchToRegister={() => setAuthStep('register')}
        />
      );
    } else if (authStep === 'register') {
      return (
        <VoterRegister
          onSwitchToLogin={() => setAuthStep('login')}
        />
      );
    } else {
      return (
        <div className="auth-container">
          <div className="auth-card">
            <h2>🗳️ Voter Portal</h2>
            <p className="auth-subtitle">Choose an option</p>
            <div className="auth-options">
              <button
                className="btn btn-primary"
                onClick={() => setAuthStep('login')}
              >
                Login
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setAuthStep('register')}
              >
                Register
              </button>
            </div>
            <button
              className="back-btn"
              onClick={onBackToSelection}
            >
              ← Back to Portal Selection
            </button>
          </div>
        </div>
      );
    }
  } else if (portalType === 'admin') {
    return (
      <>
        <AdminLogin onSuccess={() => {}} />
        <div className="back-btn-container">
          <button className="back-btn" onClick={onBackToSelection}>
            ← Back to Portal Selection
          </button>
        </div>
      </>
    );
  }
};

export default AuthPage;
