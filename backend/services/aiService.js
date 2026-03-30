const axios = require('axios');

async function getAIResponse(message) {
  try {
    const prompt = `
You are chatting like a normal human on WhatsApp.

Rules:
- Very short replies (5–12 words max)
- Casual tone (like friends chatting)
- Sometimes use slang (bro, haha, etc.)
- No formal language
- No explanation
- No AI tone

Examples:
User: Good morning  
Reply: Morning bro 😄  

User: What are you doing?  
Reply: Just chilling, you?  

User: Hello  
Reply: Hey!  

Now reply:
${message}
`;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: prompt }] }]
      }
    );

    let reply =
      response.data.candidates?.[0]?.content?.parts?.[0]?.text || "";

    reply = reply.split("\n")[0];

    if (reply.length > 100) {
      reply = reply.substring(0, 100);
    }

    if (!reply) reply = "Hey! 😄";

    return reply;

  } catch (err) {
    console.error("AI Error:", err.response?.data || err.message);
    return "Haha okay 😄";
  }
}

module.exports = { getAIResponse };