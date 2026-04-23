const { execSync } = require('child_process');
const path = require('path');

process.env.PATH += ';C:\\Program Files\\nodejs';

console.log('Starting npm install...');
try {
  const npmPath = 'C:\\Program Files\\nodejs\\node_modules\\npm\\bin\\npm-cli.js';
  execSync(`node "${npmPath}" install`, { 
    stdio: 'inherit',
    cwd: __dirname
  });
  console.log('Install completed successfully!');
} catch (e) {
  console.error('Error:', e.message);
}
