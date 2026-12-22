const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
process.env.JWT_SECRET = crypto.randomBytes(48).toString('hex');
process.env.SESSION_SECRET = crypto.randomBytes(48).toString('hex');
process.env.ENABLE_ADMIN_BOOTSTRAP = 'false';
process.env.NODE_ENV = 'test';

test('Local login issues a valid JWT and protects admin routes without a database', async () => {
  const express = require('express');
  const bcrypt = require('bcryptjs');
  const User = require('../models/User');
  const { adminAuth } = require('../middleware/auth');
  const { signToken } = require('../config/security');
  const password = crypto.randomBytes(24).toString('hex');
  const hash = await bcrypt.hash(password, 10);
  const user = { _id: '507f1f77bcf86cd799439011', email: 'test@example.invalid',
    role: 'user', comparePassword: value => bcrypt.compare(value, hash) };
  const findOne = User.findOne, findById = User.findById;
  User.findOne = async () => user;
  User.findById = async () => user;
  const app = express();
  app.use(express.json());
  app.use('/api/auth', require('../routes/auth'));
  app.get('/admin', adminAuth, (req, res) => res.sendStatus(200));
  app.use('/api/projects', require('../routes/projects'));
  const server = await new Promise(resolve => {
    const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
  });
  try {
    const base = 'http://127.0.0.1:' + server.address().port;
    const login = await fetch(base + '/api/auth/login', { method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: user.email, password }) });
    assert.equal(login.status, 200);
    const token = (await login.json()).data.token;
    const headers = { Authorization: 'Bearer ' + token };
    assert.equal((await fetch(base + '/api/auth/verify', { headers })).status, 200);
    assert.equal((await fetch(base + '/admin', { headers })).status, 403);
    assert.equal((await fetch(base + '/api/auth/logout', { method: 'POST', headers })).status, 200);
    assert.equal((await fetch(base + '/api/auth/verify', { headers })).status, 200);
    const expired = signToken({ userId: user._id }, { expiresIn: -1 });
    assert.equal((await fetch(base + '/api/auth/verify', {
      headers: { Authorization: 'Bearer ' + expired }
    })).status, 401);
    assert.equal((await fetch(base + '/api/projects/invalid-id')).status, 400);
  } finally {
    User.findOne = findOne;
    User.findById = findById;
    await new Promise(resolve => server.close(resolve));
  }
});
