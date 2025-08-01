const express = require('express');
const pool = require('../db');

const router = express.Router();

// POST /api/encuesta/responder
router.post('/responder', async (req, res) => {
  const { edad, categoria, estado_animo, id_usuario } = req.body;

  if (!edad || !categoria || !estado_animo || !id_usuario) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO respuestas_encuesta (id_usuario, edad, categoria, estado_animo) VALUES ($1, $2, $3, $4) RETURNING id',
      [id_usuario, edad, categoria, estado_animo]
    );

    res.status(201).json({ message: 'Encuesta registrada con éxito', id: result.rows[0].id });
  } catch (error) {
    console.error('Error al guardar respuesta de encuesta:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

module.exports = router;
