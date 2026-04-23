const { spawn } = require('child_process');

const npmPath = 'C:\\Program Files\\nodejs\\node_modules\\npm\\bin\\npm-cli.js';

console.log('Starting npm install...');

const child = spawn('node', [npmPath, 'install'], {
  cwd: __dirname,
  env: { ...process.env, PATH: process.env.PATH + ';C:\\Program Files\\nodejs' }
});

child.stdout.on('data', (data) => {
  console.log(`stdout: ${data}`);
});

child.stderr.on('data', (data) => {
  console.log(`stderr: ${data}`);
});

child.on('close', (code) => {
  console.log(`child process exited with code ${code}`);
  console.log('Checking node_modules...');
  const fs = require('fs');
  if (fs.existsSync('node_modules')) {
    console.log('SUCCESS: node_modules exists!');
  } else {
    console.log('ERROR: node_modules NOT found!');
  }
});
