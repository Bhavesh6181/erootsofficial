const User = require('../models/User');
const { verifyToken } = require('../config/security');
const revocations = require('../services/tokenRevocations');

const extractBearerToken = req => {
  const match = /^Bearer\s+([^\s]+)$/i.exec(req.header('Authorization') || '');
  return match?.[1] || null;
};

const getUserFromToken = async token => {
  const claims = verifyToken(token);
  if (!claims.userId || !Number.isFinite(claims.exp)) {
    const error = new Error('Invalid authentication token');
    error.name = 'JsonWebTokenError';
    throw error;
  }
  if (await revocations.isRevoked(token)) {
    const error = new Error('Token revoked');
    error.name = 'JsonWebTokenError';
    throw error;
  }
  const user = await User.findById(claims.userId);
  if (user && (claims.tokenVersion || 0) !== (user.tokenVersion || 0)) {
    const error = new Error('Session expired');
    error.name = 'JsonWebTokenError';
    throw error;
  }
  return { user, claims };
};

const isInvalidToken = error => ['JsonWebTokenError', 'TokenExpiredError', 'NotBeforeError'].includes(error.name);

const optionalAuth = async (req, res, next) => {
  const token = extractBearerToken(req);
  if (!token) { req.user = null; return next(); }
  try {
    const { user, claims } = await getUserFromToken(token);
    req.user = user || null;
    if (user) { req.authToken = token; req.authClaims = claims; }
    return next();
  } catch (error) {
    if (isInvalidToken(error)) { req.user = null; return next(); }
    return res.status(503).json({ success: false, message: 'Authentication unavailable.' });
  }
};

const auth = async (req, res, next) => {
  const token = extractBearerToken(req);
  if (!token) return res.status(401).json({ success: false, message: 'Access denied. No token provided.' });
  try {
    const { user, claims } = await getUserFromToken(token);
    if (!user) return res.status(401).json({ success: false, message: 'Invalid token. User not found.' });
    req.user = user;
    req.authToken = token;
    req.authClaims = claims;
    return next();
  } catch (error) {
    if (isInvalidToken(error)) return res.status(401).json({ success: false, message: 'Invalid or expired token.' });
    return res.status(503).json({ success: false, message: 'Authentication unavailable.' });
  }
};

const adminAuth = (req, res, next) => auth(req, res, () => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Access denied. Admin privileges required.' });
  }
  return next();
});

module.exports = { auth, adminAuth, optionalAuth };
