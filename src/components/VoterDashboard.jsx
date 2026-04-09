import React, { useState } from 'react';
import { useVoting } from '../context/VotingContext';
import VoteConfirmation from './VoteConfirmation';
import '../styles/voter.css';

const VoterDashboard = ({ onLogout }) => {
  const { projects, currentUser, voteOnProject } = useVoting();
  const [selectedProject, setSelectedProject] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleVote = (projectId) => {
    setSelectedProject(projectId);
    setShowConfirmation(true);
  };

  const handleConfirmVote = () => {
    voteOnProject(selectedProject, currentUser.id);
    setShowConfirmation(false);
    setSelectedProject(null);
  };

  const votedProject = projects.find(p => p.id === currentUser.votedFor);

  return (
    <div className="voter-dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>🗳️ Welcome, {currentUser.name}</h1>
          <p className="aadhar-info">Aadhar: {currentUser.aadharNumber}</p>
        </div>
        <button className="btn btn-secondary" onClick={onLogout}>
          Logout
        </button>
      </div>

      {currentUser.hasVoted ? (
        <div className="vote-status voted">
          <div className="status-icon">✅</div>
          <h2>Your vote has been recorded!</h2>
          <p>You voted for: <strong>{votedProject?.title}</strong></p>
          <p className="status-message">
            Thank you for participating in the vote. Your vote is secure and private.
          </p>
        </div>
      ) : (
        <>
          <div className="voting-info">
            <p>📋 Please select ONE project to vote for:</p>
          </div>

          <div className="projects-list">
            {projects.map((project) => (
              <div key={project.id} className="voting-card">
                <div className="card-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <button
                  className="btn btn-primary"
                  onClick={() => handleVote(project.id)}
                >
                  Vote for This
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {showConfirmation && (
        <VoteConfirmation
          project={projects.find(p => p.id === selectedProject)}
          onConfirm={handleConfirmVote}
          onCancel={() => setShowConfirmation(false)}
        />
      )}
    </div>
  );
};

export default VoterDashboard;
