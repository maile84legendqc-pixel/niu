const { execSync } = require('child_process');
console.log('Starting npm install...');
try {
  const output = execSync('npm install', { 
    encoding: 'utf8',
    stdio: 'inherit',
    cwd: __dirname
  });
  console.log('Install completed!');
} catch (e) {
  console.error('Error:', e.message);
}
