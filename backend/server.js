require('./config/loadEnv');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const session = require('express-session');
const { passport } = require('./config/passport');
const { getJwtSecret, getSessionSecret } = require('./config/security');

const app = express();

getJwtSecret();

// Trust proxy - required when behind reverse proxy (Render, Heroku, etc.)
app.set('trust proxy', 1);

// Security middleware
app.use(helmet());

// CORS configuration - support multiple origins
const configuredOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map(origin => origin.trim()).filter(Boolean)
  : [];
const allowedOrigins = [...new Set([
  ...configuredOrigins,
  ...(process.env.NODE_ENV === 'development'
    ? ['http://localhost:3000', 'http://localhost:5173']
    : []),
  'https://eroots.com',
  'https://www.eroots.com',
  'https://erootsofficial.vercel.app',
  'https://www.erootstech.com',
  'https://erootswebsite-lbvmfuqx.onslate.in'
])];

console.log('CORS allowed origins:', allowedOrigins);

const corsOptions = {
  origin: function(origin, callback) {
    console.log('CORS check - Request from origin:', origin);
    
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      console.log('✅ CORS allowed for origin:', origin);
      callback(null, true);
    } else {
      console.log('❌ CORS blocked for origin:', origin);
      console.log('Allowed origins are:', allowedOrigins);
      callback(null, false);
    }
  },
  credentials: true
};

// Catalyst currently supplies CORS headers for the mapped custom domain.
// Avoid emitting a second Allow-Origin header for that origin.
app.use((req, res, next) => {
  if (req.get('Origin') === 'https://www.erootstech.com') return next();
  return cors(corsOptions)(req, res, next);
});
app.options('/api/*', (req, res) => res.sendStatus(204));

// Rate limiting - more lenient for development, stricter for production
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: process.env.NODE_ENV === 'production' ? 200 : 1000, // Higher limit for development
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

// Apply to all API routes
app.use('/api/', limiter);

// All API query parameters are scalar strings. Reject nested operator objects
// before they can reach Mongoose filters.
app.use('/api', (req, res, next) => {
  if (Object.values(req.query).some(value => typeof value !== 'string')) {
    return res.status(400).json({ success: false, message: 'Invalid query parameters' });
  }
  next();
});

// More strict rate limiting for auth endpoints to prevent brute force
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: process.env.NODE_ENV === 'production' ? 10 : 50, // More lenient for development
  message: 'Too many login attempts, please try again later.',
  skipSuccessfulRequests: true, // Don't count successful requests
});

// Apply stricter limit only to login endpoint
app.use('/api/auth/login', authLimiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Session configuration for OAuth
app.use(session({
  secret: getSessionSecret(),
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Connect to MongoDB
const connectDB = require('./config/database');
connectDB();

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/services', require('./routes/services'));
app.use('/api/products', require('./routes/products'));
app.use('/api/projects', require('./routes/projects'));
app.use('/api/requests', require('./routes/requests'));
app.use('/api/testimonials', require('./routes/testimonials'));
app.use('/api/orders', require('./routes/orders'));

// Root and health check endpoints
app.get('/', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Eroots API is running',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;
  res.status(databaseConnected ? 200 : 503).json({
    database: databaseConnected ? 'connected' : 'unavailable',
    status: databaseConnected ? 'OK' : 'unavailable',
    message: 'Eroots API is running',
    timestamp: new Date().toISOString()
  });
});


// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Route not found' 
  });
});

const PORT = process.env.X_ZOHO_CATALYST_LISTEN_PORT || process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
