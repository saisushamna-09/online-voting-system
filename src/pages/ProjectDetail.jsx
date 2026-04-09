import React from 'react';
import { FiArrowLeft } from 'react-icons/fi';
import { useVoting } from '../context/VotingContext';
import { formatDate, getNetVotes } from '../utils/helpers';
import '../styles/pages.css';

const ProjectDetail = ({ project, onBack }) => {
  const { users, voteOnProject, currentUser } = useVoting();
  
  if (!project) {
    return (
      <div className="project-detail">
        <button className="btn-back" onClick={onBack}>
          <FiArrowLeft /> Back
        </button>
        <p>Project not found</p>
      </div>
    );
  }

  const creator = users.find((u) => u.id === project.createdBy);

  return (
    <div className="project-detail">
      <button className="btn-back" onClick={onBack}>
        <FiArrowLeft /> Back to Dashboard
      </button>

      <div className="detail-header">
        <h1>{project.title}</h1>
        <span className="badge">{project.category}</span>
      </div>

      <div className="detail-grid">
        <div className="detail-main">
          <div className="detail-section">
            <h2>Description</h2>
            <p>{project.description}</p>
          </div>

          <div className="detail-section">
            <h2>Details</h2>
            <div className="details-list">
              <div className="detail-item">
                <span className="label">Status:</span>
                <span className="value">{project.status}</span>
              </div>
              <div className="detail-item">
                <span className="label">Created By:</span>
                <span className="value">{creator?.name || 'Unknown'}</span>
              </div>
              <div className="detail-item">
                <span className="label">Created Date:</span>
                <span className="value">{formatDate(project.createdDate)}</span>
              </div>
              <div className="detail-item">
                <span className="label">Category:</span>
                <span className="value">{project.category}</span>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h2>Tags</h2>
            <div className="tags-list">
              {project.tags.length > 0 ? (
                project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))
              ) : (
                <p>No tags</p>
              )}
            </div>
          </div>
        </div>

        <div className="detail-sidebar">
          <div className="voting-card">
            <h3>Voting Results</h3>
            <div className="vote-stat">
              <p className="large-number">{getNetVotes(project)}</p>
              <p className="label">Net Votes</p>
            </div>

            <div className="vote-breakdown">
              <div className="breakdown-item upvotes">
                <span>{project.votes.upvotes}</span>
                <p>Upvotes</p>
              </div>
              <div className="breakdown-item downvotes">
                <span>{project.votes.downvotes}</span>
                <p>Downvotes</p>
              </div>
            </div>

            <div className="approval-rate">
              <p className="label">Approval Rate</p>
              <p className="percentage">
                {project.votes.upvotes + project.votes.downvotes === 0
                  ? 'No votes yet'
                  : `${Math.round(
                      (project.votes.upvotes /
                        (project.votes.upvotes + project.votes.downvotes)) *
                        100
                    )}%`}
              </p>
            </div>
          </div>

          <div className="contributors-card">
            <h3>Recent Activity</h3>
            <p className="info-text">Total votes cast: {project.votes.upvotes + project.votes.downvotes}</p>
            <p className="info-text">Participating users: {Object.keys(project.votes.userVotes).length}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
