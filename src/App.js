import React, { useState } from 'react';
import { VotingProvider, useVoting } from './context/VotingContext';
import PortalSelection from './components/PortalSelection';
import AuthPage from './pages/AuthPage';
import VoterDashboard from './components/VoterDashboard';
import AdminDashboard from './components/AdminDashboard';
import NotificationCenter from './components/NotificationCenter';
import './App.css';
import './styles/auth.css';
import './styles/voter.css';
import './styles/admin.css';
import './styles/modal.css';

function AppContent() {
  const { isAuthenticated, userType, logout } = useVoting();
  const [selectedPortal, setSelectedPortal] = useState(null);
  const [showPortalSelection, setShowPortalSelection] = useState(true);

  const handleSelectPortal = (portal) => {
    setSelectedPortal(portal);
    setShowPortalSelection(false);
  };

  const handleBackToSelection = () => {
    setShowPortalSelection(true);
    setSelectedPortal(null);
  };

  const handleLogout = () => {
    logout();
    setShowPortalSelection(true);
    setSelectedPortal(null);
  };

  // Show portal selection screen
  if (showPortalSelection && !isAuthenticated) {
    return <PortalSelection onSelectPortal={handleSelectPortal} />;
  }

  // Show authentication page
  if (!isAuthenticated && selectedPortal) {
    return (
      <AuthPage
        portalType={selectedPortal}
        onBackToSelection={handleBackToSelection}
      />
    );
  }

  // Show voter dashboard
  if (isAuthenticated && userType === 'voter') {
    return <VoterDashboard onLogout={handleLogout} />;
  }

  // Show admin dashboard
  if (isAuthenticated && userType === 'admin') {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  return null;
}

function App() {
  return (
    <VotingProvider>
      <div className="App">
        <AppContent />
        <NotificationCenter />
      </div>
    </VotingProvider>
  );
}

export default App;
