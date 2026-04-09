import React from 'react';
import { useVoting } from '../context/VotingContext';
import '../styles/admin.css';

const AdminDashboard = ({ onLogout }) => {
  const { voters, projects, getVoteStats } = useVoting();
  const voteStats = getVoteStats();

  const totalVotes = voters.filter(v => v.hasVoted).length;
  const totalRegistered = voters.length;

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>🔐 Admin Dashboard</h1>
        <button className="btn btn-secondary" onClick={onLogout}>
          Logout
        </button>
      </div>

      <div className="admin-stats">
        <div className="stat-card">
          <h3>Total Voters Registered</h3>
          <p className="stat-number">{totalRegistered}</p>
        </div>
        <div className="stat-card">
          <h3>Votes Cast</h3>
          <p className="stat-number">{totalVotes}</p>
        </div>
        <div className="stat-card">
          <h3>Pending Votes</h3>
          <p className="stat-number">{totalRegistered - totalVotes}</p>
        </div>
        <div className="stat-card">
          <h3>Vote Participation</h3>
          <p className="stat-number">
            {totalRegistered > 0 ? Math.round((totalVotes / totalRegistered) * 100) : 0}%
          </p>
        </div>
      </div>

      <div className="admin-content">
        <div className="results-section">
          <h2>📊 Voting Results</h2>
          <div className="results-table">
            {projects.map((project) => {
              const projectStats = voteStats[project.id];
              return (
                <div key={project.id} className="result-item">
                  <div className="result-info">
                    <h4>{project.title}</h4>
                    <p className="result-description">{project.description}</p>
                  </div>
                  <div className="result-count">
                    <span className="vote-badge">{projectStats.voteCount} votes</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="details-section">
          <h2>📋 Voter Details</h2>
          <div className="voters-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Aadhar Number</th>
                  <th>Status</th>
                  <th>Voted For</th>
                </tr>
              </thead>
              <tbody>
                {voters.map((voter) => {
                  const votedProject = voter.votedFor ? projects.find(p => p.id === voter.votedFor) : null;
                  return (
                    <tr key={voter.id} className={voter.hasVoted ? 'voted' : 'pending'}>
                      <td>{voter.name}</td>
                      <td className="aadhar-cell">{voter.aadharNumber}</td>
                      <td>
                        <span className={`status-badge ${voter.hasVoted ? 'voted' : 'pending'}`}>
                          {voter.hasVoted ? '✓ Voted' : '○ Pending'}
                        </span>
                      </td>
                      <td>
                        {votedProject ? (
                          <span className="project-name">{votedProject.title}</span>
                        ) : (
                          <span className="no-vote">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="legend">
          <p><strong>Note:</strong> Only administrators can view this detailed voting information. Voter privacy is maintained.</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
