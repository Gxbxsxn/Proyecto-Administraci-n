// server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('express').json;
const authRoutes = require('./routes/auth');
const calcRoutes = require('./routes/calc');
require('./database'); // inicializa DB

const app = express();
app.use(cors());
app.use(bodyParser());

app.use('/api/auth', authRoutes);
app.use('/api/calc', calcRoutes);

// Rápida ruta de prueba
app.get('/api/ping', (req, res) => res.json({ pong: true }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend corriendo en http://localhost:${PORT}`));
