function isGreetingText(text) {
  const keywords = [
    "good morning", "gm",
    "good night", "gn",
    "good evening"
  ];

  text = text.toLowerCase();
  return keywords.some(k => text.includes(k));
}

module.exports = { isGreetingText };