// Catalyst requires the port placeholder in dev_command. Read the environment
// directly so this also works with Windows command shells.
const { spawn } = require('node:child_process');
const path = require('node:path');
const port = process.env.ZC_SLATE_PORT;
if (!port) throw new Error('ZC_SLATE_PORT is required');
const child = spawn(process.execPath, [path.join(__dirname, '../node_modules/vite/bin/vite.js'), '--port', port], { stdio: 'inherit' });
child.on('exit', code => process.exit(code ?? 1));
