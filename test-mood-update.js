// Simple Node.js script to test the mood entry update functionality
const http = require('https');

// First, let's try to create a mood entry
const moodData1 = JSON.stringify({
  mood: 'Good',
  activities: '["Work","Learning"]',
  note: 'Feeling productive today'
});

const options1 = {
  hostname: 'localhost',
  port: 5063,
  path: '/api/Mood',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(moodData1),
    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ0ZXN0QGV4YW1wbGUuY29tIiwiaWQiOiIxIiwibmJmIjoxNzMxMTQ1NjAwLCJleHAiOjE3MzExNDkyMDAsImlhdCI6MTczMTE0NTYwMH0.5Z2J2p2Z2p2Z2p2Z2p2Z2p2Z2p2Z2p2Z2p2Z2p2Z2p2'
  }
};

const req1 = http.request(options1, (res) => {
  console.log(`First Entry Status: ${res.statusCode}`);
  res.on('data', (chunk) => {
    console.log(`First Entry Response: ${chunk}`);
  });
  
  // After the first entry, try to update it
  setTimeout(() => {
    const moodData2 = JSON.stringify({
      mood: 'Amazing',
      activities: '["Work","Learning","Social"]',
      note: 'Feeling even better now!'
    });

    const options2 = {
      hostname: 'localhost',
      port: 5063,
      path: '/api/Mood',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(moodData2),
        'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ0ZXN0QGV4YW1wbGUuY29tIiwiaWQiOiIxIiwibmJmIjoxNzMxMTQ1NjAwLCJleHAiOjE3MzExNDkyMDAsImlhdCI6MTczMTE0NTYwMH0.5Z2J2p2Z2p2Z2p2Z2p2Z2p2Z2p2Z2p2Z2p2Z2p2Z2p2'
      }
    };

    const req2 = http.request(options2, (res) => {
      console.log(`Second Entry Status: ${res.statusCode}`);
      res.on('data', (chunk) => {
        console.log(`Second Entry Response: ${chunk}`);
      });
    });

    req2.on('error', (error) => {
      console.error('Second Entry Error:', error);
    });

    req2.write(moodData2);
    req2.end();
  }, 2000);
});

req1.on('error', (error) => {
  console.error('First Entry Error:', error);
});

req1.write(moodData1);
req1.end();