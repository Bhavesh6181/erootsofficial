const crypto = require('node:crypto');
const jwt = require('jsonwebtoken');

const getJwtSecret = () => {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is required');
  return process.env.JWT_SECRET;
};

const getSessionSecret = () => process.env.SESSION_SECRET || getJwtSecret();

const signToken = (payload, options = {}) => jwt.sign(payload, getJwtSecret(), {
  ...options,
  algorithm: 'HS256',
  jwtid: crypto.randomUUID(),
});

const verifyToken = (token) => jwt.verify(token, getJwtSecret(), { algorithms: ['HS256'] });

module.exports = { getJwtSecret, getSessionSecret, signToken, verifyToken };
