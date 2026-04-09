import { v4 as uuidv4 } from 'uuid';

// Admin User
export const adminUser = {
  id: 'admin-001',
  username: 'admin',
  password: 'admin123', // In production, this would be hashed
  name: 'Admin User',
  role: 'admin',
};

// Projects/Options to vote on
export const mockProjects = [
  {
    id: uuidv4(),
    title: 'Build New Mobile App',
    description: 'Develop a new mobile application for better user experience',
    status: 'active',
    createdDate: new Date('2024-01-15'),
  },
  {
    id: uuidv4(),
    title: 'Upgrade Server Infrastructure',
    description: 'Migrate to cloud infrastructure for better scalability',
    status: 'active',
    createdDate: new Date('2024-01-20'),
  },
  {
    id: uuidv4(),
    title: 'Implement AI Features',
    description: 'Add artificial intelligence capabilities to our platform',
    status: 'active',
    createdDate: new Date('2024-01-10'),
  },
  {
    id: uuidv4(),
    title: 'Enhance Security System',
    description: 'Improve security and data protection mechanisms',
    status: 'active',
    createdDate: new Date('2024-01-05'),
  },
];

// Voters (registered users)
export const mockVoters = [
  {
    id: uuidv4(),
    aadharNumber: '1234-5678-9012',
    name: 'Raj Kumar',
    password: '$2a$10$KIX3mI6iUcQ6g9/2h7oKDONxD7l6kKCqYqkQXqKqKqKqKqKqKqKq', // password: voter123
    hasVoted: false,
    votedFor: null,
    registeredDate: new Date('2024-02-01'),
  },
];

// Helper function to validate Aadhar format
export const validateAadharFormat = (aadhar) => {
  const aadharRegex = /^\d{4}-\d{4}-\d{4}$/;
  return aadharRegex.test(aadhar);
};

// Helper function to validate password
export const validatePassword = (password) => {
  return password.length >= 6;
};

// Helper function to get vote count
export const getVoteCount = (voters, projectId) => {
  return voters.filter(voter => voter.votedFor === projectId).length;
};

// Helper function to get total votes
export const getTotalVotes = (voters) => {
  return voters.filter(voter => voter.hasVoted).length;
};
