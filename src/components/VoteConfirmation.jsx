import React from 'react';
import '../styles/modal.css';

const VoteConfirmation = ({ project, onConfirm, onCancel }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>⚠️ Confirm Your Vote</h2>
          <button className="modal-close" onClick={onCancel}>✕</button>
        </div>

        <div className="modal-body">
          <p className="confirmation-text">
            Are you sure you want to vote for:
          </p>
          <div className="project-highlight">
            <h3>{project?.title}</h3>
            <p>{project?.description}</p>
          </div>
          <div className="important-notice">
            <p className="notice-title">⚠️ Important:</p>
            <ul>
              <li>You can only vote <strong>ONCE</strong></li>
              <li>This action <strong>CANNOT</strong> be undone</li>
              <li>Only administrators can see who voted for what</li>
              <li>Your vote is final once confirmed</li>
            </ul>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn btn-confirm" onClick={onConfirm}>
            Yes, Confirm Vote
          </button>
        </div>
      </div>
    </div>
  );
};

export default VoteConfirmation;
