const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

process.env.PATH += ';C:\\Program Files\\nodejs';

console.log('=== Step 1: Running npm install ===');
const npmPath = 'C:\\Program Files\\nodejs\\node_modules\\npm\\bin\\npm-cli.js';

const npm = spawn('node', [npmPath, 'install'], {
  cwd: __dirname,
  stdio: 'inherit'
});

npm.on('close', (code) => {
  console.log(`\nnpm install exited with code ${code}`);
  
  if (fs.existsSync(path.join(__dirname, 'node_modules'))) {
    console.log('SUCCESS: node_modules exists!');
    
    console.log('\n=== Step 2: Starting vite dev server ===');
    const vitePath = path.join(__dirname, 'node_modules', '.bin', 'vite.js');
    
    if (fs.existsSync(vitePath)) {
      const vite = spawn('node', [vitePath, '--port=3000', '--host=0.0.0.0'], {
        cwd: __dirname,
        stdio: 'inherit'
      });
    } else {
      console.log('Vite not found, trying npx...');
      const vite = spawn('node', [npmPath, 'exec', '--', 'vite', '--port=3000', '--host=0.0.0.0'], {
        cwd: __dirname,
        stdio: 'inherit'
      });
    }
  } else {
    console.log('ERROR: node_modules was NOT created!');
  }
});
