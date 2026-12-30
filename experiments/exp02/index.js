// Experiment 2: Perform CRUD operations on files using fs module
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'sample.txt');

// 1. CREATE
fs.writeFileSync(filePath, 'Hello! This is a sample file.\n');
console.log('1. CREATE: sample.txt created.');

// 2. READ
let content = fs.readFileSync(filePath, 'utf8');
console.log('2. READ:\n' + content.trim());

// 3. UPDATE (Append)
fs.appendFileSync(filePath, 'Appended line: Learning Node.js fs module.\n');
content = fs.readFileSync(filePath, 'utf8');
console.log('3. UPDATE & READ AGAIN:\n' + content.trim());

// 4. DELETE
fs.unlinkSync(filePath);
console.log('4. DELETE: sample.txt deleted.');
