import React from 'react';
import { useVoting } from '../context/VotingContext';
import { getRoleLabel, getInitials, getUserVotingPower } from '../utils/helpers';
import '../styles/components.css';

const UserProfile = () => {
  const { currentUser, users, switchUser } = useVoting();
  const votingPower = getUserVotingPower(currentUser);

  return (
    <div className="user-profile">
      <div className="profile-header">
        <div 
          className="avatar" 
          style={{ backgroundColor: currentUser.avatarColor }}
        >
          {getInitials(currentUser.name)}
        </div>
        <div className="profile-info">
          <h3>{currentUser.name}</h3>
          <p className="role">{getRoleLabel(currentUser.role)}</p>
          <p className="voting-power">Voting Power: <strong>{votingPower}</strong></p>
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat">
          <span className="label">Votes Used</span>
          <span className="value">{currentUser.totalVotesUsed}</span>
        </div>
        <div className="stat">
          <span className="label">Votes Available</span>
          <span className="value">{votingPower * 10}</span>
        </div>
      </div>

      <div className="user-switcher">
        <p className="switcher-label">Switch User:</p>
        <div className="user-list">
          {users.map((user) => (
            <button
              key={user.id}
              className={`user-option ${currentUser.id === user.id ? 'active' : ''}`}
              onClick={() => switchUser(user.id)}
              style={{ borderLeftColor: user.avatarColor }}
            >
              <div className="small-avatar" style={{ backgroundColor: user.avatarColor }}>
                {getInitials(user.name)}
              </div>
              <div className="user-option-info">
                <strong>{user.name}</strong>
                <small>{getRoleLabel(user.role)}</small>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
