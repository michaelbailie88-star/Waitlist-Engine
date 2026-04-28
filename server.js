
const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.static('public'));

const FILE = 'emails.json';

// Ensure file exists
if (!fs.existsSync(FILE)) {
  fs.writeFileSync(FILE, JSON.stringify([]));
}

// Add email
app.post('/signup', (req, res) => {
  const { email } = req.body;
  const data = JSON.parse(fs.readFileSync(FILE));

  if (!data.includes(email)) {
    data.push(email);
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
  }

  res.json({ success: true });
});

// View emails
app.get('/emails', (req, res) => {
  const data = JSON.parse(fs.readFileSync(FILE));
  res.json(data);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Running on ${PORT}`));