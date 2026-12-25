require('dotenv').config();   // must come before requiring db
const express = require('express');
const pool = require('./db');

const app = express();
app.use(express.json());      // lets you read JSON request bodies

app.get('/api/health', (req, res) => {
  res.json({ success: true, data: { status: 'ok' } });
});

app.listen(process.env.PORT, () => console.log('Server running'));