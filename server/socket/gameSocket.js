const jwt = require('jsonwebtoken');
const User = require('../models/User');

const onlineUsers = new Map(); // userId -> socketId

const initSocket = (io) => {
  // Auth middleware for socket
  io.use(async (socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) return next(new Error('Authentication error'));
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select('username character level rank');
      if (!user) return next(new Error('User not found'));
      socket.user = user;
      next();
    } catch {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', async (socket) => {
    const userId = socket.user._id.toString();
    onlineUsers.set(userId, socket.id);

    console.log(`🟢 ${socket.user.username} connected`);

    // Update online status
    await User.findByIdAndUpdate(userId, { isOnline: true });

    // Broadcast online count
    io.emit('online_count', onlineUsers.size);

    // Join user's own room for private events
    socket.join(userId);

    // Global chat message
    socket.on('chat_message', (data) => {
      const message = {
        id: Date.now(),
        user: socket.user.username,
        character: socket.user.character,
        level: socket.user.level,
        rank: socket.user.rank,
        text: data.text?.slice(0, 200), // limit length
        timestamp: new Date(),
      };
      io.emit('chat_message', message);
    });

    // Player typing indicator
    socket.on('typing', () => {
      socket.broadcast.emit('user_typing', { username: socket.user.username });
    });

    // Mission events
    socket.on('mission_started', (data) => {
      socket.broadcast.emit('player_activity', {
        type: 'mission_started',
        username: socket.user.username,
        missionTitle: data.missionTitle,
      });
    });

    socket.on('mission_completed', (data) => {
      io.emit('player_activity', {
        type: 'mission_completed',
        username: socket.user.username,
        missionTitle: data.missionTitle,
        xpGained: data.xpGained,
      });
    });

    socket.on('level_up', (data) => {
      io.emit('player_activity', {
        type: 'level_up',
        username: socket.user.username,
        newLevel: data.newLevel,
      });
    });

    // Disconnect
    socket.on('disconnect', async () => {
      onlineUsers.delete(userId);
      await User.findByIdAndUpdate(userId, { isOnline: false, lastSeen: new Date() });
      io.emit('online_count', onlineUsers.size);
      console.log(`🔴 ${socket.user.username} disconnected`);
    });
  });
};

module.exports = { initSocket };
