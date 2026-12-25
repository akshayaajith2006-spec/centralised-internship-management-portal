require('dotenv').config();   
const express = require('express');
const pool = require('./db');

const app = express();
app.use(express.json());      

app.get('/api/health', (req, res) => {
  res.json({ success: true, data: { status: 'ok' } });
});
app.get('/api/health/db', async (req, res) => {
  try {
    await pool.query('SELECT 1');  
    res.json({ success: true, data: { database: 'connected' } });
  } catch (error) {
    console.error(error);           
    res.status(500).json({
      success: false,
      error: { code: 'DB_UNAVAILABLE', message: 'Database is not reachable' },
    });
  }
});
app.listen(process.env.PORT, () => console.log('Server running'));