const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const candidateEnvFiles = [
  path.resolve(__dirname, '..', '..', '.env'),
  path.resolve(__dirname, '..', '..', '.env.local'),
  path.resolve(__dirname, '..', '.env'),
  path.resolve(__dirname, '..', '.env.local'),
];

const loadedEnvFiles = [];

// Hosted production uses Catalyst's environment settings exclusively.
for (const envFile of process.env.NODE_ENV === 'production' ? [] : candidateEnvFiles) {
  if (fs.existsSync(envFile)) {
    dotenv.config({ path: envFile, override: false });
    loadedEnvFiles.push(envFile);
  }
}

module.exports = {
  loadedEnvFiles,
};
