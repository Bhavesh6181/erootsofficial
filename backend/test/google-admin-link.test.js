const test = require('node:test');
const assert = require('node:assert/strict');
const { canLinkGoogleAdmin } = require('../config/appConfig');

test('Google admin linking requires explicit opt-in and the configured authoritative identity', () => {
  process.env.ADMIN_EMAIL = 'admin@gmail.com';
  process.env.ENABLE_GOOGLE_ADMIN_LINKING = 'true';
  const admin = { email: 'admin@gmail.com', role: 'admin' };
  assert.equal(canLinkGoogleAdmin(admin, 'admin@gmail.com'), true);
  assert.equal(canLinkGoogleAdmin({ ...admin, role: 'user' }, 'admin@gmail.com'), false);
  assert.equal(canLinkGoogleAdmin({ ...admin, googleId: 'other' }, 'admin@gmail.com'), false);
  assert.equal(canLinkGoogleAdmin(admin, 'other@gmail.com'), false);
  process.env.ADMIN_EMAIL = 'admin@example.com';
  assert.equal(canLinkGoogleAdmin({ email: 'admin@example.com', role: 'admin' }, 'admin@example.com'), false);
  assert.equal(canLinkGoogleAdmin({ email: 'admin@example.com', role: 'admin' }, 'admin@example.com', { hd: 'example.com' }), true);
  process.env.ENABLE_GOOGLE_ADMIN_LINKING = 'false';
  assert.equal(canLinkGoogleAdmin(admin, 'admin@gmail.com'), false);
});
