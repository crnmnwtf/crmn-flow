"use client";

import React, { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { io, Socket } from 'socket.io-client';
import { Notification } from '@/lib/socket';

interface NotificationData {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: string;
  read: boolean;
}

/**
 * Notification manager component that handles real-time notifications
 * @returns {JSX.Element} Notification manager component
 */
export function NotificationManager(): JSX.Element | null {
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  const [socket, setSocket] = useState<Socket | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Initialize socket connection
    const socketInstance = io({
      path: '/api/socketio',
      transports: ['websocket']
    });
    
    setSocket(socketInstance);

    // Listen for notifications
    socketInstance.on('notification', (notification: Notification) => {
      const notificationData: NotificationData = {
        ...notification,
        read: false
      };
      
      setNotifications(prev => [notificationData, ...prev]);
      
      // Show toast notification
      toast({
        title: notification.title,
        description: notification.message,
        variant: notification.type === 'error' ? 'destructive' : 
                 notification.type === 'success' ? 'default' : 
                 'default'
      });
    });

    // Clean up on unmount
    return () => {
      socketInstance.disconnect();
    };
  }, [toast]);

  // Function to mark a notification as read
  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, read: true } 
          : notification
      )
    );
  };

  // Function to mark all notifications as read
  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  // Function to clear all notifications
  const clearAll = () => {
    setNotifications([]);
  };

  // Only render the component if there are notifications
  if (notifications.length === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2">
      {notifications.slice(0, 5).map(notification => (
        <div
          key={notification.id}
          className={`p-4 rounded-lg shadow-lg border transition-all duration-300 ${
            notification.type === 'error' ? 'bg-destructive text-destructive-foreground border-destructive/50' :
            notification.type === 'success' ? 'bg-success text-success-foreground border-success/50' :
            notification.type === 'warning' ? 'bg-warning text-warning-foreground border-warning/50' :
            'bg-background text-foreground border'
          }`}
        >
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-medium">{notification.title}</h4>
              <p className="text-sm opacity-90">{notification.message}</p>
            </div>
            <button
              onClick={() => markAsRead(notification.id)}
              className="text-xs opacity-70 hover:opacity-100"
            >
              Dismiss
            </button>
          </div>
          <div className="text-xs opacity-70 mt-2">
            {new Date(notification.timestamp).toLocaleTimeString()}
          </div>
        </div>
      ))}
    </div>
  );
}

export default NotificationManager;