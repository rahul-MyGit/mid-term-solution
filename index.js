const express = require('express');
const http = require('http');
const connectDB = require('./lib/db');
const AttendanceWebSocket = require('./lib/websocket');

// Routes
const authRoutes = require('./routes/authRoutes');
const classRoutes = require('./routes/classRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const server = http.createServer(app);

app.use(express.json());

connectDB();

app.use('/auth', authRoutes);
app.use('/class', classRoutes);
app.use('/attendance', attendanceRoutes);
app.use('/students', studentRoutes);

// Setup WebSocket
new AttendanceWebSocket(server);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`WebSocket available at ws://localhost:${PORT}/ws`);
});
