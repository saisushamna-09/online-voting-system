import React, { createContext, useContext, useState, useCallback } from 'react';
import { mockProjects, mockVoters, adminUser } from '../data/mockData';

const VotingContext = createContext();

export const VotingProvider = ({ children }) => {
  const [projects] = useState(mockProjects);
  const [voters, setVoters] = useState(mockVoters);
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState(null); // 'admin' or 'voter'
  const [notifications, setNotifications] = useState([]);

  // Add notification
  const addNotification = useCallback((message) => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 3000);
  }, []);

  // Register new voter
  const registerVoter = useCallback((aadharNumber, name, password) => {
    setVoters((prevVoters) => {
      const voterExists = prevVoters.some(v => v.aadharNumber === aadharNumber);
      if (voterExists) {
        addNotification('This Aadhar number is already registered!');
        return prevVoters;
      }

      const newVoter = {
        id: Date.now().toString(),
        aadharNumber,
        name,
        password, // In production, hash this
        hasVoted: false,
        votedFor: null,
        registeredDate: new Date(),
      };

      addNotification(`Welcome ${name}! Registration successful. Please login.`);
      return [...prevVoters, newVoter];
    });
    return true;
  }, [addNotification]);

  // Login voter
  const loginVoter = useCallback((aadharNumber, password) => {
    const voter = voters.find(
      (v) => v.aadharNumber === aadharNumber && v.password === password
    );

    if (voter) {
      setCurrentUser(voter);
      setIsAuthenticated(true);
      setUserType('voter');
      addNotification(`Welcome back, ${voter.name}!`);
      return true;
    } else {
      addNotification('Invalid Aadhar number or password!');
      return false;
    }
  }, [voters, addNotification]);

  // Login admin
  const loginAdmin = useCallback((username, password) => {
    if (username === adminUser.username && password === adminUser.password) {
      setCurrentUser(adminUser);
      setIsAuthenticated(true);
      setUserType('admin');
      addNotification('Admin login successful!');
      return true;
    } else {
      addNotification('Invalid admin credentials!');
      return false;
    }
  }, [addNotification]);

  // Vote on project
  const voteOnProject = useCallback((projectId, voterId) => {
    setVoters((prev) =>
      prev.map((voter) => {
        if (voter.id === voterId) {
          addNotification(`Vote recorded! Thanks for voting.`);
          return {
            ...voter,
            hasVoted: true,
            votedFor: projectId,
          };
        }
        return voter;
      })
    );
  }, [addNotification]);

  // Logout
  const logout = useCallback(() => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    setUserType(null);
    addNotification('Logged out successfully!');
  }, [addNotification]);

  // Get vote statistics (only for admin)
  const getVoteStats = useCallback(() => {
    if (userType !== 'admin') return null;

    const voteStats = {};
    projects.forEach((project) => {
      voteStats[project.id] = {
        projectTitle: project.title,
        voteCount: voters.filter((v) => v.votedFor === project.id).length,
        voters: voters.filter((v) => v.votedFor === project.id).map(v => ({
          name: v.name,
          aadhar: v.aadharNumber,
        })),
      };
    });

    return voteStats;
  }, [projects, voters, userType]);

  const value = {
    projects,
    voters,
    currentUser,
    isAuthenticated,
    userType,
    notifications,
    registerVoter,
    loginVoter,
    loginAdmin,
    logout,
    voteOnProject,
    addNotification,
    getVoteStats,
  };

  return (
    <VotingContext.Provider value={value}>{children}</VotingContext.Provider>
  );
};

export const useVoting = () => {
  const context = useContext(VotingContext);
  if (!context) {
    throw new Error('useVoting must be used within a VotingProvider');
  }
  return context;
};
