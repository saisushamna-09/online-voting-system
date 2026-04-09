import React from 'react';
import '../styles/auth.css';

const PortalSelection = ({ onSelectPortal }) => {
  return (
    <div className="portal-selection">
      <div className="selection-header">
        <h1>🗳️ Voting Portal</h1>
        <p>Select your portal to continue</p>
      </div>

      <div className="portal-cards">
        <div className="portal-card voter-card" onClick={() => onSelectPortal('voter')}>
          <div className="portal-icon">👤</div>
          <h3>Voter Portal</h3>
          <p>Login or register to cast your vote</p>
          <button className="btn btn-primary">Enter</button>
        </div>

        <div className="portal-card admin-card" onClick={() => onSelectPortal('admin')}>
          <div className="portal-icon">🔐</div>
          <h3>Admin Portal</h3>
          <p>View voting results and analytics</p>
          <button className="btn btn-primary">Enter</button>
        </div>
      </div>
    </div>
  );
};

export default PortalSelection;
