const express = require('express');
const mongoose = require('mongoose');
const Juego = require('../models/juego');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const arrayJuegos = await Juego.find().sort({ titulo: 1 });
    res.render('juegos', { titulo: 'Catálogo de juegos', arrayJuegos });
  } catch (error) { res.status(500).send('Error al consultar los juegos'); }
});

router.get('/crear', (req, res) => res.render('crear', { titulo: 'Crear juego' }));
router.post('/', async (req, res) => {
  try {
    await Juego.create({ titulo: req.body.titulo, plataforma: req.body.plataforma, precio: req.body.precio });
    res.redirect('/juegos');
  } catch (error) { res.status(400).send('No se pudo crear el juego'); }
});

router.get('/:id', async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) return res.status(400).render('404');
  try {
    const juego = await Juego.findById(req.params.id);
    if (!juego) return res.status(404).render('404');
    res.render('detalle', { titulo: juego.titulo, juego });
  } catch (error) { res.status(500).send('Error al consultar el juego'); }
});

router.put('/:id', async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) return res.status(400).send('Id no válido');
  try {
    const juego = await Juego.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after', runValidators: true });
    if (!juego) return res.status(404).send('Juego no encontrado');
    res.redirect('/juegos');
  } catch (error) { res.status(400).send('Error al modificar el juego'); }
});

router.delete('/:id', async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) return res.status(400).send('Id no válido');
  try {
    const juego = await Juego.findByIdAndDelete(req.params.id);
    if (!juego) return res.status(404).send('Juego no encontrado');
    res.redirect('/juegos');
  } catch (error) { res.status(400).send('Error al borrar el juego'); }
});

module.exports = router;
