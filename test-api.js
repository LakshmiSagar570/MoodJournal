// Simple Node.js script to test the API endpoints
const http = require('http');

// Test the register endpoint
const registerData = JSON.stringify({
  Name: 'Test User',
  email: 'test@example.com',
  password: 'password123'
});

const registerOptions = {
  hostname: 'localhost',
  port: 5063,
  path: '/api/Auth/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(registerData)
  }
};

const registerReq = http.request(registerOptions, (res) => {
  console.log(`Register Status: ${res.statusCode}`);
  res.on('data', (chunk) => {
    console.log(`Register Response: ${chunk}`);
  });
});

registerReq.on('error', (error) => {
  console.error('Register Error:', error);
});

registerReq.write(registerData);
registerReq.end();