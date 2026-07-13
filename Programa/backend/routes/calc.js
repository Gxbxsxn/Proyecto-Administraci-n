// routes/calc.js
const express = require('express');
const db = require('../database');
const router = express.Router();

// Guardar historial (puedes llamar a esto desde frontend cuando el usuario esté logueado)
router.post('/history', (req, res) => {
  const { userId, type, content } = req.body;
  if (!userId || !type || !content) return res.status(400).json({ error: 'Faltan campos' });

  db.run('INSERT INTO history (user_id, type, content) VALUES (?, ?, ?)', [userId, type, content], function (err) {
    if (err) return res.status(500).json({ error: 'Error guardando historial' });
    res.json({ message: 'Historial guardado', id: this.lastID });
  });
});

// Obtener historial por usuario
router.get('/history/:userId', (req, res) => {
  const userId = req.params.userId;
  db.all('SELECT id, type, content, created_at FROM history WHERE user_id = ? ORDER BY created_at DESC', [userId], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Error obteniendo historial' });
    res.json({ history: rows });
  });
});

module.exports = router;
