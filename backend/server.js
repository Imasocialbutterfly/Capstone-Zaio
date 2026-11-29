import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import userRoutes from './routes/userRoutes.js';
import listingRoutes from './routes/listings.js';
import reservationRoutes from './routes/reservations.js';
import adminRoutes from './routes/adminRoutes.js';

dotenv.config();

const requiredEnvVars = ['MONGODB_URL', 'JWT_SECRET'];
for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    console.error(`Missing required environment variable: ${envVar}`);
    process.exit(1);
  }
}

const app = express();

// ── CORS FIRST — before body parsers and routes ────────────────
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5173',
  process.env.CLIENT_URL,
].filter(Boolean);

console.log('CORS allowed origins:', allowedOrigins);

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    // Log so you can see exactly what origin hit the backend
    console.log('CORS blocked origin:', origin);
    // Return false (not an Error) so preflight still returns headers
    return callback(null, false);
  },
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

// Explicit preflight handler — responds to OPTIONS before anything else
app.options('*', cors(corsOptions));
app.use(cors(corsOptions));

// ── Body parsers AFTER CORS ────────────────────────────────────
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Log the origin on every request (helps diagnose CORS issues)
app.use((req, _res, next) => {
  console.log(
    `${new Date().toISOString()} - ${req.method} ${req.originalUrl} - origin: ${req.headers.origin || 'none'}`
  );
  next();
});

app.get('/api/test', (_req, res) => res.json({ message: 'Server is working!' }));
app.get('/health', (_req, res) => res.json({ ok: true }));

app.use('/api/users', userRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (_req, res) => res.json({ msg: 'welcome to the app!!!' }));

app.use((err, _req, res, _next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 10000;

mongoose.connect(process.env.MONGODB_URL)
++s  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log('Server listening on port', PORT));
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });