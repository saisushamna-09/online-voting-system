import React from 'react';
import { useVoting } from '../context/VotingContext';
import '../styles/notification.css';

const NotificationCenter = () => {
  const { notifications } = useVoting();

  return (
    <div className="notification-center">
      {notifications.map((notif) => (
        <div key={notif.id} className="notification">
          {notif.message}
        </div>
      ))}
    </div>
  );
};

export default NotificationCenter;
