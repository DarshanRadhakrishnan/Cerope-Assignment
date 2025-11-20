// server.js
require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');

const app = express();

// Connect Database
connectDB("mongodb+srv://darshan2005rv:DARSHAN2005@cerope.wr8pmnq.mongodb.net/cerope?retryWrites=true&w=majority&appName=cerope");

// Middlewares
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// CORS - adjust origin to your frontend address during development
app.use(cors({
  origin: true, // allow all origins (adjust in production to your frontend URL)
  credentials: true
}));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);

// Root
app.get('/', (req, res) => {
  res.send({ message: 'Cerope backend is running' });
});

// Error handling middleware
app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  res.status(statusCode).json({
    message: err.message,
    // In development we can return stack — remove in production
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack
  });
});

// Start server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
