const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const encuestaRoutes = require('./routes/encuesta');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('frontend'));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/encuesta', encuestaRoutes);

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/frontend/index.html');
});

// Start server
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
