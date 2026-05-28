import dns from 'dns';
dns.setDefaultResultOrder('ipv4first');

import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import connectDB from './config/db.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

// Route Imports
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

// Load Environment variables
dotenv.config();

// Connect to MongoDB Atlas
connectDB();

const app = express();

// Security & Logger Middleware
app.use(helmet());

const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

if (process.env.CLIENT_URL) {
  allowedOrigins.push(process.env.CLIENT_URL);
}

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    
    const isLocalhost = origin.startsWith('http://localhost:') || origin.startsWith('http://127.0.0.1:');
    const isVercel = origin.endsWith('.vercel.app');
    const isAllowedCustom = allowedOrigins.includes(origin);

    if (isLocalhost || isVercel || isAllowedCustom) {
      return callback(null, true);
    } else {
      return callback(new Error('Not allowed by CORS'), false);
    }
  },
  credentials: true
}));

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Body Parsing Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root Route
app.get('/', (req, res) => {
  res.send('Ecommerce Backend API Running...');
});

// Health Check Route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date(),
    environment: process.env.NODE_ENV
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Self-ping to prevent server sleep (for Render/Heroku/etc. free tiers)
const keepAlive = () => {
  const url = process.env.APP_URL || process.env.RENDER_EXTERNAL_URL;
  if (!url) {
    console.log('[Keep-Alive] No APP_URL or RENDER_EXTERNAL_URL defined. Self-ping skipped in local development.');
    return;
  }

  // Ping every 14 minutes (840,000 milliseconds)
  const INTERVAL = 14 * 60 * 1000;
  console.log(`[Keep-Alive] Self-ping active. Pinging: ${url}/api/health every 14 minutes.`);
  
  setInterval(async () => {
    try {
      const res = await fetch(`${url}/api/health`);
      console.log(`[Keep-Alive] Self-ping successful: Status ${res.status} at ${new Date().toLocaleTimeString()}`);
    } catch (err) {
      console.error(`[Keep-Alive] Self-ping failed: ${err.message}`);
    }
  }, INTERVAL);
};

app.listen(PORT, () => {
  console.log(
    `[Server] running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`
  );
  keepAlive();
});