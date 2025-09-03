import { Server, Socket } from 'socket.io';
import { performanceMonitor } from '@/lib/monitoring/performance';
import { logger } from '@/lib/logging/logger';

/**
 * Interface for message payloads
 * @interface MessagePayload
 * @property {string} text - The message text
 * @property {string} senderId - The ID of the sender
 * @property {string} timestamp - ISO timestamp of when the message was sent
 */
interface MessagePayload {
  text: string;
  senderId: string;
  timestamp: string;
}

/**
 * Interface for business events
 * @interface BusinessEvent
 * @property {'campaign' | 'participant' | 'mobileUnit' | 'franchise' | 'partnership' | 'event' | 'financial' | 'inventory'} type - The type of business event
 * @property {'created' | 'updated' | 'deleted'} action - The action performed
 * @property {any} data - The event data
 * @property {string} timestamp - ISO timestamp of when the event occurred
 */
interface BusinessEvent {
  type: 'campaign' | 'participant' | 'mobileUnit' | 'franchise' | 'partnership' | 'event' | 'financial' | 'inventory';
  action: 'created' | 'updated' | 'deleted';
  data: any;
  timestamp: string;
}

/**
 * Interface for real-time notifications
 * @interface Notification
 * @property {string} id - Unique notification ID
 * @property {string} title - Notification title
 * @property {string} message - Notification message
 * @property {'info' | 'warning' | 'error' | 'success'} type - Notification type
 * @property {string} userId - Target user ID (optional for broadcast)
 * @property {string} timestamp - ISO timestamp
 */
interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  userId?: string;
  timestamp: string;
}

/**
 * Sets up Socket.IO event listeners and handlers
 * @param {Server} io - The Socket.IO server instance
 * @returns {void}
 * 
 * @example
 * import { Server } from 'socket.io';
 * import { setupSocket } from '@/lib/socket';
 * 
 * const io = new Server(server);
 * setupSocket(io);
 */
export const setupSocket = (io: Server) => {
  // Map to store user rooms
  const userRooms = new Map<string, string>(); // socketId -> userId
  // Map to store connected clients and their connection times
  const connectedClients = new Map<string, number>(); // socketId -> connectTime

  // Track connection metrics
  io.on('connection', (socket: Socket) => {
    const connectTime = Date.now();
    connectedClients.set(socket.id, connectTime);
    
    logger.socketEvent('connection', socket.id);
    logger.info('Client connected', { 
      socketId: socket.id, 
      clientsCount: connectedClients.size 
    });
    
    // Record connection in performance metrics
    performanceMonitor.recordApiMetric({
      timestamp: connectTime,
      endpoint: 'socket.io',
      method: 'CONNECT',
      duration: 0,
      userId: userRooms.get(socket.id)
    });

    // Handle user authentication
    socket.on('authenticate', (userId: string) => {
      userRooms.set(socket.id, userId);
      socket.join(`user-${userId}`);
      
      logger.socketEvent('authenticate', socket.id, { userId });
      logger.info(`User ${userId} authenticated and joined room`);
      
      // Send welcome notification
      const welcomeNotification: Notification = {
        id: `notif_${Date.now()}`,
        title: 'Welcome!',
        message: 'You have been successfully connected to the real-time system.',
        type: 'success',
        userId,
        timestamp: new Date().toISOString()
      };
      
      socket.emit('notification', welcomeNotification);
    });

    // Handle messages
    socket.on('message', (msg: MessagePayload) => {
      logger.socketEvent('message', socket.id, msg);
      
      // Echo: broadcast message only to the client who sent the message
      socket.emit('message', {
        text: `Echo: ${msg.text}`,
        senderId: 'system',
        timestamp: new Date().toISOString(),
      });
    });

    // Handle business events
    socket.on('business-event', (event: BusinessEvent) => {
      // Broadcast to all connected clients
      io.emit('business-event', event);
      
      // Log the event
      logger.socketEvent('business-event', socket.id, event);
      logger.info('Business event broadcast', event);
      
      // Record in performance metrics
      performanceMonitor.recordApiMetric({
        timestamp: Date.now(),
        endpoint: 'business-event',
        method: 'SOCKET',
        duration: 0,
        userId: userRooms.get(socket.id)
      });
    });

    // Handle specific module events
    socket.on('campaign-event', (event: BusinessEvent) => {
      io.emit('campaign-event', event);
      logger.socketEvent('campaign-event', socket.id, event);
      logger.info('Campaign event broadcast', event);
    });

    socket.on('participant-event', (event: BusinessEvent) => {
      io.emit('participant-event', event);
      logger.socketEvent('participant-event', socket.id, event);
      logger.info('Participant event broadcast', event);
    });

    socket.on('mobile-unit-event', (event: BusinessEvent) => {
      io.emit('mobile-unit-event', event);
      logger.socketEvent('mobile-unit-event', socket.id, event);
      logger.info('Mobile unit event broadcast', event);
    });

    socket.on('franchise-event', (event: BusinessEvent) => {
      io.emit('franchise-event', event);
      logger.socketEvent('franchise-event', socket.id, event);
      logger.info('Franchise event broadcast', event);
    });

    socket.on('partnership-event', (event: BusinessEvent) => {
      io.emit('partnership-event', event);
      logger.socketEvent('partnership-event', socket.id, event);
      logger.info('Partnership event broadcast', event);
    });

    socket.on('community-event', (event: BusinessEvent) => {
      io.emit('community-event', event);
      logger.socketEvent('community-event', socket.id, event);
      logger.info('Community event broadcast', event);
    });

    socket.on('financial-event', (event: BusinessEvent) => {
      io.emit('financial-event', event);
      logger.socketEvent('financial-event', socket.id, event);
      logger.info('Financial event broadcast', event);
    });

    socket.on('inventory-event', (event: BusinessEvent) => {
      io.emit('inventory-event', event);
      logger.socketEvent('inventory-event', socket.id, event);
      logger.info('Inventory event broadcast', event);
    });

    // Handle notifications
    socket.on('send-notification', (notification: Notification) => {
      logger.socketEvent('send-notification', socket.id, notification);
      
      // If notification has a specific user ID, send to that user only
      if (notification.userId) {
        const room = `user-${notification.userId}`;
        socket.to(room).emit('notification', notification);
        logger.info(`Notification sent to user ${notification.userId}`, notification);
      } else {
        // Otherwise broadcast to all users
        io.emit('notification', notification);
        logger.info('Notification broadcast to all users', notification);
      }
    });

    // Handle real-time data requests
    socket.on('request-data', (request: { type: string; id?: string }) => {
      logger.socketEvent('request-data', socket.id, request);
      
      // Emit a response event with requested data
      // In a real implementation, you would fetch actual data from your database
      socket.emit('data-response', {
        type: request.type,
        id: request.id,
        data: {}, // Placeholder for actual data
        timestamp: new Date().toISOString()
      });
    });

    // Handle room joining for specific business modules
    socket.on('join-module', (module: string) => {
      socket.join(module);
      logger.socketEvent('join-module', socket.id, { module });
      logger.info(`Socket ${socket.id} joined module room: ${module}`);
    });

    socket.on('leave-module', (module: string) => {
      socket.leave(module);
      logger.socketEvent('leave-module', socket.id, { module });
      logger.info(`Socket ${socket.id} left module room: ${module}`);
    });

    // Handle disconnect
    socket.on('disconnect', (reason) => {
      const userId = userRooms.get(socket.id);
      const connectTime = connectedClients.get(socket.id);
      const duration = connectTime ? Date.now() - connectTime : 0;
      
      if (userId) {
        userRooms.delete(socket.id);
        logger.info(`User ${userId} disconnected`, { 
          socketId: socket.id, 
          reason, 
          sessionDuration: duration 
        });
      } else {
        logger.info('Client disconnected', { 
          socketId: socket.id, 
          reason, 
          sessionDuration: duration 
        });
      }
      
      connectedClients.delete(socket.id);
      
      // Record disconnection in performance metrics
      performanceMonitor.recordApiMetric({
        timestamp: Date.now(),
        endpoint: 'socket.io',
        method: 'DISCONNECT',
        duration,
        userId
      });
    });

    // Send welcome message
    socket.emit('message', {
      text: 'Welcome to CRNMN Business Management System WebSocket Server!',
      senderId: 'system',
      timestamp: new Date().toISOString(),
    });
    
    // Send system status
    socket.emit('system-status', {
      status: 'online',
      timestamp: new Date().toISOString(),
      clientsCount: connectedClients.size
    });
  });
  
  // Periodically emit system status to all clients
  setInterval(() => {
    io.emit('system-status', {
      status: 'online',
      timestamp: new Date().toISOString(),
      clientsCount: connectedClients.size
    });
  }, 30000); // Every 30 seconds
};