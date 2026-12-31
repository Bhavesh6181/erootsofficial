const test = require('node:test');
const assert = require('node:assert/strict');
const { validateProductionConfig } = require('../config/productionConfig');

const valid = {
  NODE_ENV: 'production',
  MONGODB_URI: 'mongodb://db.example.invalid/eroots',
  JWT_SECRET: 'a'.repeat(48),
  CLIENT_URL: 'https://site.example.invalid',
  CORS_ORIGIN: 'https://site.example.invalid,https://preview.example.invalid'
};

test('production settings require secure URLs and strong JWT configuration', () => {
  assert.doesNotThrow(() => validateProductionConfig(valid));
  for (const override of [
    { MONGODB_URI: '' }, { JWT_SECRET: 'short' }, { CLIENT_URL: 'http://localhost:5173' },
    { CORS_ORIGIN: 'https://site.example.invalid/path' }, { ENABLE_TEST_ROUTES: 'true' },
    { ENABLE_ADMIN_BOOTSTRAP: 'true' }, { GOOGLE_CLIENT_ID: 'incomplete' }
  ]) assert.throws(() => validateProductionConfig({ ...valid, ...override }));
  assert.doesNotThrow(() => validateProductionConfig({ ...valid, GOOGLE_CLIENT_ID: 'id',
    GOOGLE_CLIENT_SECRET: 'secret', GOOGLE_CALLBACK_URL: 'https://api.example.invalid/api/auth/google/callback' }));
  assert.throws(() => validateProductionConfig({ ...valid, GOOGLE_CLIENT_ID: 'id',
    GOOGLE_CLIENT_SECRET: 'secret', GOOGLE_CALLBACK_URL: 'http://api.example.invalid/api/auth/google/callback' }));
});
