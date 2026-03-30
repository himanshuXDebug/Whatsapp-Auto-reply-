require('dotenv').config();

const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const { getAIResponse } = require('./services/aiService');

const userLastReply = {};
let botReady = false;

const client = new Client({
  authStrategy: new LocalAuth({
    clientId: "bot-session"
  }),
  puppeteer: {
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  }
});
client.on('qr', qr => {
  console.log("📱 Scan QR Code:");
  qrcode.generate(qr, { small: true });
});
client.on('ready', () => {
  console.log("⏳ Bot warming up...");

  setTimeout(() => {
    botReady = true;
    console.log("✅ Bot fully active");
  }, 5000); // faster start
});

client.on('disconnected', (reason) => {
  console.log("❌ Disconnected:", reason);
});

function randomDelay() {
  return Math.floor(Math.random() * 1500) + 500; // 0.5–2 sec
}

function canReply(user) {
  const now = Date.now();

  if (!userLastReply[user] || now - userLastReply[user] > 10000) {
    userLastReply[user] = now;
    return true;
  }
  return false;
}

client.on('message', async msg => {
  try {
    if (!botReady) return;

    if (msg.from.includes("@g.us")) return;

    if (msg.fromMe) return;

    if (!msg.body || msg.body.trim() === "") return;

    if (!canReply(msg.from)) return;

    console.log("📩 Incoming:", msg.body);

    await new Promise(r => setTimeout(r, randomDelay()));

    let reply = await getAIResponse(msg.body);

    const variations = ["", " 😄", " bro", " haha", " 😅"];
    reply += variations[Math.floor(Math.random() * variations.length)];

    console.log("🤖 Reply:", reply);

    await msg.reply(reply);

  } catch (err) {
    console.error("❌ Message Error:", err.message);
  }
});

client.initialize();