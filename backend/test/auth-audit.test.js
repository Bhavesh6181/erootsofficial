const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
process.env.JWT_SECRET = crypto.randomBytes(48).toString('hex');
process.env.SESSION_SECRET = crypto.randomBytes(48).toString('hex');
process.env.GOOGLE_CLIENT_ID = 'isolated-test-client';
process.env.GOOGLE_CLIENT_SECRET = crypto.randomBytes(32).toString('hex');
process.env.GOOGLE_CALLBACK_URL = 'https://api.example.invalid/api/auth/google/callback';
process.env.CLIENT_URL = 'https://example.invalid';
process.env.NODE_ENV = 'test';
process.env.ENABLE_ADMIN_BOOTSTRAP = 'false';

const User = require('../models/User');
const { passport } = require('../config/passport');
const verify = passport._strategy('google')._verify;
const profile = { id: 'test-google-id', emails: [{ value: 'test@example.invalid' }],
  _json: { email_verified: true }, photos: [] };
const google = p => new Promise(resolve => verify(null, null, p, (error, user) => resolve({ error, user })));

test('Google rejects unverified identity and email collisions', async () => {
  const unverified = await google({ ...profile, _json: {} });
  assert.ok(unverified.error);
  const original = User.findOne;
  try {
    User.findOne = async query => query.email ? { role: 'admin' } : null;
    assert.equal((await google(profile)).user, false);
    User.findOne = async query => query.googleId ? { _id: 'existing', role: 'user' } : null;
    assert.equal((await google(profile)).user._id, 'existing');
    User.findOne = async () => null;
    const save = User.prototype.save;
    try {
      User.prototype.save = async function () { return this; };
      const created = await google(profile);
      assert.equal(created.user.role, 'user');
      assert.equal(created.user.googleId, profile.id);
    } finally { User.prototype.save = save; }
  } finally { User.findOne = original; }
});

test('OAuth rejects callbacks without state and bootstrap is disabled', async () => {
  const express = require('express');
  const app = express();
  app.use(express.json());
  app.use(passport.initialize());
  app.use('/api/auth', require('../routes/auth'));
  const server = await new Promise(resolve => {
    const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
  });
  try {
    const base = 'http://127.0.0.1:' + server.address().port;
    const callback = await fetch(base + '/api/auth/google/callback?state=invalid', { redirect: 'manual' });
    assert.equal(callback.status, 302);
    assert.ok(callback.headers.get('location').includes('authentication_failed'));
    const register = await fetch(base + '/api/auth/register', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}'
    });
    assert.equal(register.status, 403);
  } finally { await new Promise(resolve => server.close(resolve)); }
});

test('User password is hashed on save and missing passwords reject login', async () => {
  const insert = User.collection.insertOne;
  try {
    User.collection.insertOne = async doc => ({ acknowledged: true, insertedId: doc._id });
    const password = crypto.randomBytes(20).toString('hex');
    const user = new User({ email: 'test@example.invalid', password });
    await user.save();
    assert.notEqual(user.password, password);
    assert.equal(await user.comparePassword(password), true);
    assert.equal(await new User({ email: 'google@example.invalid', authProvider: 'google' }).comparePassword(password), false);
  } finally { User.collection.insertOne = insert; }
});

test('All application schemas validate required fields and declared indexes', async () => {
  for (const name of ['User', 'Project', 'Product', 'Service', 'Testimonial', 'ProjectRequest', 'Order']) {
    const Model = require('../models/' + name);
    const error = new Model().validateSync();
    assert.ok(error, name + ' must reject an empty document');
    assert.ok(Array.isArray(Model.schema.indexes()), name);
  }
  assert.ok(User.schema.indexes().some(([keys, options]) => keys.email && options.unique));
  assert.ok(User.schema.indexes().some(([keys, options]) => keys.googleId && options.unique && options.sparse));
});
