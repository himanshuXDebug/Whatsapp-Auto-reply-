const fs = require('fs');
const path = require('path');

const GREETING_DIR = './greetings';
const USED_DIR = './used_images';

function getRandomImage() {
  const files = fs.readdirSync(GREETING_DIR);

  if (files.length === 0) return null;

  const randomFile = files[Math.floor(Math.random() * files.length)];
  return path.join(GREETING_DIR, randomFile);
}

function moveToUsed(imagePath) {
  const fileName = path.basename(imagePath);
  const newPath = path.join(USED_DIR, fileName);

  fs.renameSync(imagePath, newPath);
}

module.exports = { getRandomImage, moveToUsed };