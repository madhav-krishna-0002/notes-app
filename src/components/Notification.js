import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function Notification() {
  const { notification } = useAuth();
  if (!notification) return null;
  return (
    <div className={`notification notif-${notification.type}`}>
      <span>{notification.type === 'success' ? '✓' : '✕'}</span>
      {notification.msg}
    </div>
  );
}
