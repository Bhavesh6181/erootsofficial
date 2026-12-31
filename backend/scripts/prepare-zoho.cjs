// Prepare a private, isolated AppSail build directory. No deployment is performed.
const fs = require('node:fs');
const path = require('node:path');
const { validateProductionConfig } = require('../config/productionConfig');

if (process.env.NODE_ENV !== 'production') {
  throw new Error('Set NODE_ENV=production and supply the target environment settings first.');
}
validateProductionConfig(process.env);

const keys = [
  'NODE_ENV', 'MONGODB_URI', 'JWT_SECRET', 'JWT_EXPIRE', 'CLIENT_URL', 'CORS_ORIGIN',
  'CORS_PLATFORM_MANAGED', 'ADMIN_EMAIL', 'ADMIN_PANEL_URL', 'ENABLE_ADMIN_BOOTSTRAP',
  'ENABLE_CHECKOUT_ACCOUNT_CREATION', 'ENABLE_TEST_ROUTES', 'ENABLED_PAYMENT_METHODS',
  'GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET', 'GOOGLE_CALLBACK_URL', 'ENABLE_GOOGLE_ADMIN_LINKING',
  'SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'EMAIL_USER', 'EMAIL_PASS',
  'EMAIL_FROM', 'EMAIL_FROM_NAME', 'FORMSPREE_URL', 'FORMSPREE_FORM_ID'
];
const env = Object.fromEntries(keys.filter(key => process.env[key] !== undefined)
  .map(key => [key, process.env[key]]));
const root = path.resolve(__dirname, '../..');
const parent = path.join(root, '.zoho-build');
fs.mkdirSync(parent, { recursive: true, mode: 0o700 });
const destination = fs.mkdtempSync(path.join(parent, 'api-'));
for (const entry of ['server.js', 'package.json', 'package-lock.json', 'config', 'middleware', 'models', 'routes', 'services']) {
  fs.cpSync(path.join(root, 'backend', entry), path.join(destination, entry), { recursive: true });
}
const config = { command: 'node server.js', build_path: '.', stack: 'node22', memory: 256,
  catalyst_auth: false, env_variables: env };
fs.writeFileSync(path.join(destination, 'app-config.json'), JSON.stringify(config, null, 2), { mode: 0o600 });
console.log('Private AppSail build prepared at ' + destination);
console.log('This directory contains secrets. Remove it after deployment.');
