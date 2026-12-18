const API_BASE = 'http://localhost:3000';

// Send command
async function sendCommand() {
  const input = document.getElementById('cmd-input');
  const output = document.getElementById('cmd-output');
  const cmd = input.value.trim();
  if (!cmd) return;
  output.textContent = '⏳ Running...';
  try {
    const res = await fetch(`${API_BASE}/api/command`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ command: cmd })
    });
    const data = await res.json();
    output.textContent = data.result || data.error || 'No output';
  } catch (e) {
    output.textContent = '❌ Connection failed: ' + e.message;
  }
  input.value = '';
}

// Update system status
async function updateStatus() {
  try {
    const res = await fetch(`${API_BASE}/api/status`);
    const data = await res.json();
    document.getElementById('cpu').textContent = `CPU: ${data.cpu}%`;
    document.getElementById('memory').textContent = `Memory: ${data.memory}%`;
    document.getElementById('network').textContent = `Network: ${data.network}`;
    document.getElementById('uptime').textContent = `Uptime: ${data.uptime}s`;
  } catch (e) { /* silent */ }
}

// Event listeners
document.getElementById('cmd-send').addEventListener('click', sendCommand);
document.getElementById('cmd-input').addEventListener('keypress', e => {
  if (e.key === 'Enter') sendCommand();
});

// Auto-refresh status every 5 seconds
setInterval(updateStatus, 5000);
updateStatus();