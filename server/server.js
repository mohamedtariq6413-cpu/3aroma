const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const connectDB = require('./utils/db');
const errorHandler = require('./middleware/errorHandler');
const { initSocket } = require('./socket/gameSocket');

// Routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const missionRoutes = require('./routes/missions');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Connect Database
connectDB();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/missions', missionRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '3AROMA Server is running' });
});

// Socket.io
initSocket(io);

// Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🔥 3AROMA Server running on port ${PORT}`);
});

module.exports = { app, io };
