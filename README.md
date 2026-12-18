# 🛡️ SentinelAI - Autonomous Security Dashboard

An AI-powered security dashboard that automates network scanning, vulnerability detection, and penetration testing using tools like Nmap, SQLmap, Nuclei, Nikto, and more — all controlled through a natural language AI agent.

## ✨ Features

- 🤖 **AI Command Center** — Type natural language commands, AI converts them to real security tool commands
- 🖥️ **Live Terminal** — Real-time output streaming from executed commands
- 📊 **Dashboard** — Visual scan results, vulnerability reports, and risk scores
- ⚙️ **Tool Integration** — Nmap, SQLmap, Nuclei, Nikto, Dirsearch, Gobuster, Hydra, Wpscan & more
- 🔒 **Secure** — Environment-based API key management, input sanitization

## 🧰 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | HTML5, CSS3 (Tailwind), Vanilla JS |
| Backend | Node.js, Express.js |
| AI | Groq API (Llama3-70B) |
| Security Tools | Nmap, SQLmap, Nuclei, Nikto, etc. |

## 🚀 Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/dsiam7001/sentinel-ai-dashboard.git
cd sentinel-ai-dashboard

# 2. Install dependencies
npm install

# 3. Create .env file
echo "GROQ_API_KEY=your_groq_api_key_here" > .env
echo "PORT=5000" >> .env

# 4. Start the server
npm start

# 5. Open browser
# Visit http://localhost:5000
```

## 📁 Project Structure

```
sentinel-ai-dashboard/
├── app.js              # Backend server (Express)
├── index.html          # Frontend dashboard
├── style.css           # Custom styles
├── script.js           # Frontend logic
├── package.json        # Dependencies
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## 🔧 Environment Variables

| Variable | Description |
|----------|-------------|
| `GROQ_API_KEY` | Your Groq API key for AI commands |
| `PORT` | Server port (default: 5000) |

## 📸 Screenshot

> Dark-themed hacker dashboard with live terminal output

## 📄 License

MIT License — Free to use, modify, and distribute.

---

**Built with ❤️ by [MD SIAM](https://github.com/dsiam7001)**