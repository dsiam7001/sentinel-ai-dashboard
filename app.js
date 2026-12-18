const express = require('express');
const app = express();
const port = 3001;

app.get('/', (req, res) => {
  res.send('SentinelAI Dashboard API is running!');
});

app.listen(port, () => {
  console.log(`SentinelAI Dashboard API listening at http://localhost:${port}`);
});