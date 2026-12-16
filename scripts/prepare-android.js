const fs = require('fs');
const path = require('path');
const source = path.join(__dirname, '..', 'index.html');
const targetDir = path.join(__dirname, '..', 'www');
fs.mkdirSync(targetDir, { recursive: true });
fs.copyFileSync(source, path.join(targetDir, 'index.html'));
console.log('Gammarov Académie web app copied to www/.');