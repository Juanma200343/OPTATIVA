const express = require('express');
const mongoose = require('mongoose');
const Juego = require('../models/juego');

const router = express.Router();
const idValido = (id) => /^[a-fA-F0-9]{24}$/.test(id);
const errorDatos = 'Revisa los datos: título, plataforma y precio (0 o más) son obligatorios';
const errorDuplicado = 'Ya existe un juego con ese título';

function responderErrorEsquema(error) {
  if (error && error.code === 11000) return errorDuplicado;
  return errorDatos;
}

// GET /api/juegos — listado y filtros combinables
router.get('/', async (req, res) => {
  try {
    const filtro = {};
    if (req.query.plataforma) filtro.plataforma = req.query.plataforma;
    if (req.query.max !== undefined) {
      const max = Number(req.query.max);
      if (Number.isNaN(max)) {
        return res.status(400).json({ error: 'max debe ser un número' });
      }
      filtro.precio = { $lte: max };
    }
    const juegos = await Juego.find(filtro).sort({ titulo: 1 });
    return res.status(200).json(juegos);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error al consultar los juegos' });
  }
});

// POST /api/juegos — crear
router.post('/', async (req, res) => {
  try {
    const juego = await Juego.create({
      titulo: req.body.titulo,
      plataforma: req.body.plataforma,
      precio: req.body.precio
    });
    return res.status(201).json(juego);
  } catch (error) {
    return res.status(400).json({ error: responderErrorEsquema(error) });
  }
});

// GET /api/juegos/:id — detalle
router.get('/:id', async (req, res) => {
  if (!idValido(req.params.id)) return res.status(400).json({ error: 'Id no válido' });
  try {
    const juego = await Juego.findById(req.params.id);
    if (!juego) return res.status(404).json({ error: 'Juego no encontrado' });
    return res.status(200).json(juego);
  } catch (error) {
    return res.status(400).json({ error: 'Id no válido' });
  }
});

// PUT /api/juegos/:id — modificación parcial
router.put('/:id', async (req, res) => {
  if (!idValido(req.params.id)) return res.status(400).json({ error: 'Id no válido' });
  const cambios = {};
  for (const campo of ['titulo', 'plataforma', 'precio']) {
    if (Object.prototype.hasOwnProperty.call(req.body, campo)) cambios[campo] = req.body[campo];
  }
  try {
    const juego = await Juego.findByIdAndUpdate(req.params.id, cambios, {
      returnDocument: 'after',
      runValidators: true
    });
    if (!juego) return res.status(404).json({ error: 'Juego no encontrado' });
    return res.status(200).json(juego);
  } catch (error) {
    return res.status(400).json({ error: responderErrorEsquema(error) });
  }
});

// DELETE /api/juegos/:id — borrar sin cuerpo
router.delete('/:id', async (req, res) => {
  if (!idValido(req.params.id)) return res.status(400).json({ error: 'Id no válido' });
  try {
    const juego = await Juego.findByIdAndDelete(req.params.id);
    if (!juego) return res.status(404).json({ error: 'Juego no encontrado' });
    return res.status(204).end();
  } catch (error) {
    return res.status(400).json({ error: 'Id no válido' });
  }
});

module.exports = router;
