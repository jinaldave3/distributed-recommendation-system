const fs = require('fs');
const actions = ['view', 'click', 'like'];

function generateEvent() {
  return {
    userId: Math.floor(Math.random() * 1000),
    itemId: Math.floor(Math.random() * 50),
    action: actions[Math.floor(Math.random() * actions.length)],
    timestamp: new Date().toISOString()
  };
}

const file = fs.createWriteStream('events.jsonl');

for (let i = 0; i < 100; i++) {
  const event = generateEvent();
  file.write(JSON.stringify(event) + '\n');
}

file.end(() => console.log("✅ 100 user events written to events.jsonl"));
