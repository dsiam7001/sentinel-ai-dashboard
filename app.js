const express = require('express');
const { exec } = require('child_process');
const axios = require('axios');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/api/agent/command', async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ error: 'Prompt is required' });
  try {
    const aiResponse = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama3-70b-8192',
        messages: [
          { role: 'system', content: 'You are a security tool command generator. Output ONLY the exact Linux/Bash command. No explanations, no markdown, no backticks.' },
          { role: 'user', content: prompt }
        ],
        max_tokens: 200,
        temperature: 0.1
      },
      { headers: { 'Authorization': `Bearer ${process.env.GROQ_API_KEY}`, 'Content-Type': 'application/json' } }
    );
    const command = aiResponse.data.choices[0].message.content.trim();
    exec(command, { timeout: 30000 }, (error, stdout, stderr) => {
      if (error) return res.json({ command, output: stderr || error.message, status: 'error', timestamp: new Date().toISOString() });
      res.json({ command, output: stdout, status: 'success', timestamp: new Date().toISOString() });
    });
  } catch (err) {
    res.status(500).json({ error: err.message, status: 'failed', timestamp: new Date().toISOString() });
  }
});

app.post('/api/scan/nmap', (req, res) => {
  const { target } = req.body;
  const command = `nmap -sV -sC ${target}`;
  exec(command, { timeout: 60000 }, (err, stdout, stderr) => {
    res.json({ command, output: stdout || stderr || err?.message, timestamp: new Date().toISOString() });
  });
});

app.post('/api/scan/nuclei', (req, res) => {
  const { target } = req.body;
  const command = `nuclei -u ${target} -silent`;
  exec(command, { timeout: 60000 }, (err, stdout, stderr) => {
    res.json({ command, output: stdout || stderr || err?.message, timestamp: new Date().toISOString() });
  });
});

app.post('/api/scan/whatweb', (req, res) => {
  const { target } = req.body;
  const command = `whatweb ${target}`;
  exec(command, { timeout: 30000 }, (err, stdout, stderr) => {
    res.json({ command, output: stdout || stderr || err?.message, timestamp: new Date().toISOString() });
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'online', uptime: process.uptime(), timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🛡️ SentinelAI Dashboard running at http://localhost:${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}/api/`);
});