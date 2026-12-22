const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');

// Only a loopback MongoDB is permitted. Every run uses a fresh database name.
const uri = process.env.TEST_MONGODB_URI;
test('Isolated MongoDB authentication and admin CRUD', { skip: !uri }, async () => {
  const parsed = new URL(uri);
  assert.equal(parsed.protocol, 'mongodb:');
  assert.equal(parsed.hostname, '127.0.0.1');
  assert.ok(!parsed.username && !parsed.password && !parsed.search);
  process.env.NODE_ENV = 'test';
  process.env.JWT_SECRET = crypto.randomBytes(48).toString('hex');
  process.env.SESSION_SECRET = crypto.randomBytes(48).toString('hex');
  process.env.ENABLE_ADMIN_BOOTSTRAP = 'false';
  const mongoose = require('mongoose');
  const express = require('express');
  const User = require('../models/User');
  await mongoose.connect(uri, { dbName: 'eroots_test_' + crypto.randomUUID().replaceAll('-', '') });
  let server;
  try {
    await require('../services/tokenRevocations').ensureIndex();
    const password = crypto.randomBytes(24).toString('hex');
    const admin = await User.create({ email: 'admin@example.invalid', password, role: 'admin' });
    const app = express();
    app.use(express.json());
    app.use('/api/auth', require('../routes/auth'));
    const fixtures = {
      projects: { title: 'Test project', description: 'Isolated test', category: 'Other' },
      products: { name: 'Test product', description: 'Isolated test', category: 'test', price: 10, stock: 1, image: '/test.jpg' },
      services: { title: 'Test service', description: 'Isolated test', icon: 'Code' },
      testimonials: { name: 'Test', email: 'test@example.invalid', content: 'Isolated test', rating: 5 }
    };
    for (const name of Object.keys(fixtures)) app.use('/api/' + name, require('../routes/' + name));
    server = await new Promise(resolve => {
      const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
    });
    const base = 'http://127.0.0.1:' + server.address().port;
    const request = (path, method = 'GET', data, token) => fetch(base + path, {
      method, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
      ...(data ? { body: JSON.stringify(data) } : {})
    });
    const login = await request('/api/auth/login', 'POST', { email: admin.email, password });
    assert.equal(login.status, 200);
    const token = (await login.json()).data.token;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const path = '/api/' + name;
      assert.equal((await request(path, 'POST', fixture)).status, 401);
      const created = await request(path, 'POST', fixture, token);
      assert.equal(created.status, 201, name + ' create');
      const id = (await created.json()).data._id;
      assert.equal((await request(path + '/' + id, 'GET', undefined, token)).status, 200, name + ' read');
      const field = name === 'products' ? 'name' : name === 'testimonials' ? 'content' : 'title';
      assert.equal((await request(path + '/' + id, 'PUT', { [field]: 'Updated test' }, token)).status, 200, name + ' update');
      assert.equal((await request(path + '/' + id, 'DELETE', undefined, token)).status, 200, name + ' delete');
    }
    assert.equal((await request('/api/auth/logout', 'POST', {}, token)).status, 200);
    assert.equal((await request('/api/auth/verify', 'GET', undefined, token)).status, 401);
    const indexes = await mongoose.connection.db.collection('auth_token_revocations_v1').indexes();
    assert.ok(indexes.some(index => index.name === 'expiresAt_ttl' && index.expireAfterSeconds === 0));
  } finally {
    if (server) await new Promise(resolve => server.close(resolve));
    await mongoose.disconnect();
  }
});
