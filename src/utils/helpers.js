import { VOTE_POWER } from '../data/mockData';

export const getNetVotes = (project) => {
  return project.votes.upvotes - project.votes.downvotes;
};

export const getVotePercentage = (project) => {
  const total = project.votes.upvotes + project.votes.downvotes;
  if (total === 0) return 0;
  return Math.round((project.votes.upvotes / total) * 100);
};

export const getUserVoteStatus = (project, userId) => {
  const vote = project.votes.userVotes[userId];
  if (!vote) return null;
  return vote > 0 ? 'upvote' : 'downvote';
};

export const getUserVotingPower = (user) => {
  return VOTE_POWER[user.role] || 1;
};

export const getRoleLabel = (role) => {
  return {
    admin: 'Administrator',
    power_user: 'Power User',
    regular: 'Regular User',
  }[role] || role;
};

export const getInitials = (name) => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const sortProjectsByVotes = (projects) => {
  return [...projects].sort((a, b) => {
    const netA = getNetVotes(a);
    const netB = getNetVotes(b);
    return netB - netA;
  });
};

export const getProjectStats = (projects) => {
  return {
    totalProjects: projects.length,
    totalVotes: projects.reduce((sum, p) => sum + p.votes.upvotes + p.votes.downvotes, 0),
    avgVotesPerProject: Math.round(
      projects.reduce((sum, p) => sum + p.votes.upvotes + p.votes.downvotes, 0) /
        (projects.length || 1)
    ),
    mostVoted: projects.length > 0 ? projects.reduce((max, p) => {
      const maxVotes = max.votes.upvotes + max.votes.downvotes;
      const pVotes = p.votes.upvotes + p.votes.downvotes;
      return pVotes > maxVotes ? p : max;
    }) : null,
  };
};
