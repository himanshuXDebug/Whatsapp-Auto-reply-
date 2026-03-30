=
## Project Architecture

```
Frontend (React)
        ↓
Backend API (Express)
        ↓
WhatsApp Automation (whatsapp-web.js)
        ↓
AI Engine (Gemini API)
```

---

## 📁 Folder Structure ( main files & folders)

```
whatsapp-ai-bot/
│
├── backend/
│   ├── bot.js
│   ├── server.js
│   ├── services/
│   │   └── aiService.js
│   ├── utils/
│   ├── .env
│
├── frontend/
│   ├── src/(more components in src folder)
│   │   ├── App.jsx
│   │   ├── styles.css
│
└── README.md
```

---

## ⚙️ Tech Stack

* **Frontend:** React (Vite)
* **Backend:** Node.js + Express
* **Automation:** whatsapp-web.js
* **AI:** Google Gemini API ( You can change to Claude or Open AI )
* **Styling:** Custom CSS (Dashboard UI)

---

## 🔑 Prerequisites

* Node.js **v18 (Recommended)**
* npm
* WhatsApp account (secondary number recommended)
* Gemini API Key

---

## 🔧 Installation

### 1. Clone the repository

```
git clone https://github.com/himanshuXDebug/Whatsapp-Auto-reply.git
cd Whatsapp-Auto-reply
```

---

### 2. Setup Backend

```
cd backend
npm install
```

Create `.env` file:

```
GEMINI_API_KEY=your_api_key_here
PORT=3000
```

---

### 3. Setup Frontend

```
cd ../frontend
npm install
```

---

## ▶️ Running the Project

### Start Backend Server

```
cd backend
node server.js
```

---

### Start WhatsApp Bot

```
node bot.js ( Different Terminal)
```

---

### Start Frontend

```
cd frontend
npm run dev
```

---

## 📱 How It Works

1. Open frontend ( http://localhost:5173/ )
2. Click **Start Bot**
3. Scan QR code using WhatsApp ( Terminal )
4. Send a message from another phone
5. Bot replies automatically using AI

---

## 🧠 AI Behavior

* Replies are **short and natural**
* Avoids robotic responses
* Maintains **conversation memory**
* Minimal emoji usage
* Context-aware replies

---

## ⚠️ Important Notes

* This uses **unofficial WhatsApp automation**
* Use only for:

  * Demo purposes
  * Personal testing
* Do NOT run continuously (risk of ban)

---

## 🧪 Demo Mode (Recommended)

* Run bot for **5–10 minutes**
* Test with **1–2 chats only**
* Stop after demonstration

---

## 🚧 Ongoing Improvements

This project is actively evolving. More advanced features, optimizations, and UI enhancements are currently in progress.

### Planned updates include:

* Smarter conversation memory
* More human-like response tuning
* Advanced automation controls
* Improved dashboard experience

Stay tuned for upcoming releases 🚀

## 💡 Key Learning

This project demonstrates:

* AI integration in real-time systems
* Automation workflow design
* Human-like response engineering
* Full-stack architecture (React + Node)

---

## 👨‍💻 Author

**Himanshu**

