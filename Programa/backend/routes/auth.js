// routes/auth.js
const express = require('express');
const bcrypt = require('bcrypt');
const db = require('../database');
const router = express.Router();

const SALT_ROUNDS = 10;

// Register
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ error: 'Faltan campos' });

    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    db.run('INSERT INTO users (username, password) VALUES (?, ?)', [username, hash], function (err) {
      if (err) {
        if (err.message && err.message.includes('UNIQUE')) {
          return res.status(409).json({ error: 'Usuario ya existe' });
        }
        return res.status(500).json({ error: 'Error al registrar' });
      }
      res.json({ message: 'Usuario creado', userId: this.lastID });
    });
  } catch (e) {
    res.status(500).json({ error: 'Error interno' });
  }
});

// Login
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Faltan campos' });

  db.get('SELECT id, username, password FROM users WHERE username = ?', [username], async (err, row) => {
    if (err) return res.status(500).json({ error: 'Error en DB' });
    if (!row) return res.status(401).json({ error: 'Credenciales inválidas' });

    const match = await bcrypt.compare(password, row.password);
    if (!match) return res.status(401).json({ error: 'Credenciales inválidas' });

    // Para simplicidad no usamos JWT: devolvemos user id + username
    res.json({ message: 'Login exitoso', user: { id: row.id, username: row.username } });
  });
});

module.exports = router;
