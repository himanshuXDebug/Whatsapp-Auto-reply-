require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let botMode = "both";

app.post('/start', (req, res) => {
  botMode = req.body.mode;
  console.log("Bot mode options: 'text', 'image', 'both'");
  console.log("Bot trying to set mode to:", botMode);
  console.log("Valid modes are: 'text', 'image', 'both'");
  console.log("If you see this message, the mode is likely valid. If not, check the input.");
  console.log("Setting bot mode...");
  console.log("Mode set to:", botMode);
  res.send({ status: "Bot Started" });
});

app.get('/mode', (req, res) => {
  res.send({ mode: botMode });
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});