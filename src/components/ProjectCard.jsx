import React from 'react';
import { FiThumbsUp, FiThumbsDown, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { useVoting } from '../context/VotingContext';
import { getNetVotes, getVotePercentage, getUserVoteStatus, getUserVotingPower } from '../utils/helpers';
import '../styles/components.css';

const ProjectCard = ({ project, onEdit, onDelete, onSelect }) => {
  const { currentUser, voteOnProject } = useVoting();
  const netVotes = getNetVotes(project);
  const percentage = getVotePercentage(project);
  const userVote = getUserVoteStatus(project, currentUser.id);
  const votingPower = getUserVotingPower(currentUser);

  const handleUpvote = () => {
    voteOnProject(project.id, 'upvote', currentUser.id);
  };

  const handleDownvote = () => {
    voteOnProject(project.id, 'downvote', currentUser.id);
  };

  return (
    <div className="project-card">
      <div className="card-header">
        <div className="card-title-section" onClick={onSelect}>
          <h3 className="card-title">{project.title}</h3>
          <p className="card-category">{project.category}</p>
        </div>
        <div className="card-actions">
          <button className="btn-icon" onClick={onEdit} title="Edit">
            <FiEdit2 />
          </button>
          <button className="btn-icon delete" onClick={onDelete} title="Delete">
            <FiTrash2 />
          </button>
        </div>
      </div>

      <p className="card-description">{project.description}</p>

      <div className="card-tags">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>

      <div className="card-voting">
        <div className="voting-stats">
          <span className={`vote-count ${netVotes > 0 ? 'positive' : netVotes < 0 ? 'negative' : ''}`}>
            Net Votes: {netVotes}
          </span>
          <span className="vote-details">
            {project.votes.upvotes} ↑ / {project.votes.downvotes} ↓ ({percentage}%)
          </span>
        </div>

        <div className="voting-bar">
          <div className="bar-background">
            <div className="bar-fill upvotes" style={{ width: `${percentage}%` }}></div>
          </div>
        </div>

        <div className="voting-buttons">
          <button
            className={`btn-vote upvote ${userVote === 'upvote' ? 'active' : ''}`}
            onClick={handleUpvote}
            title={`Vote Power: ${votingPower}`}
          >
            <FiThumbsUp /> +{votingPower}
          </button>
          <button
            className={`btn-vote downvote ${userVote === 'downvote' ? 'active' : ''}`}
            onClick={handleDownvote}
            title={`Vote Power: ${votingPower}`}
          >
            <FiThumbsDown /> -{votingPower}
          </button>
        </div>
      </div>

      <div className="card-footer">
        <small>Category: {project.category}</small>
      </div>
    </div>
  );
};

export default ProjectCard;
