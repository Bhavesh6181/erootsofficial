require('./config/loadEnv');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { passport } = require('./config/passport');
const { getJwtSecret } = require('./config/security');
const { validateProductionConfig, normalizeOrigin } = require('./config/productionConfig');

const app = express();

getJwtSecret();
validateProductionConfig(process.env);

// Trust proxy - required when behind reverse proxy (Render, Heroku, etc.)
app.set('trust proxy', 1);

// Security middleware
app.use(helmet());

// CORS configuration - support multiple origins
const configuredOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map(normalizeOrigin).filter(Boolean)
  : [];
const allowedOrigins = [...new Set([
  ...configuredOrigins,
  ...(process.env.NODE_ENV === 'development'
    ? ['http://localhost:3000', 'http://localhost:5173']
    : []),
  ...(process.env.CLIENT_URL ? [process.env.CLIENT_URL.replace(/\/$/, '')] : [])
])];

const corsOptions = {
  origin: function(origin, callback) {
    if (!origin) return callback(null, true);
    callback(null, allowedOrigins.includes(origin));
  },
  credentials: true
};

// Enable only when the hosting proxy is configured to own all CORS headers.
app.use((req, res, next) => {
  if (process.env.CORS_PLATFORM_MANAGED === 'true') return next();
  // AppSail's mapped-domain proxy already supplies CORS for the primary
  // client origin. Avoid emitting duplicate headers, which browsers reject.
  if (process.env.X_ZOHO_CATALYST_LISTEN_PORT &&
      req.headers.origin === process.env.CLIENT_URL?.replace(/\/$/, '')) return next();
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

// OAuth uses a short-lived state cookie and JWTs, so no instance-local sessions are needed.
app.use(passport.initialize());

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
  const databaseConnected = connectDB.isReady();
  res.status(databaseConnected ? 200 : 503).json({
    database: databaseConnected ? 'connected' : 'unavailable',
    status: databaseConnected ? 'OK' : 'unavailable',
    message: 'Eroots API is running',
    timestamp: new Date().toISOString()
  });
});
app.get('/api/live', (req, res) => res.json({ status: 'OK' }));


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
