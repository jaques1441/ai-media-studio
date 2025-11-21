const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/generate-image', async (req, res) => {
  const prompt = req.body.prompt || '';
  res.json({ url: 'https://via.placeholder.com/512?text=' + encodeURIComponent(prompt) });
});

app.listen(3001, () => console.log('Backend running on 3001'));