require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// CORS solo para la API y el origen del cliente de la práctica.
app.use('/api', cors({ origin: 'http://localhost:4200' }));
app.use('/api/juegos', require('./routes/api'));
app.use('/juegos', require('./routes/juegos'));
app.use('/plataformas', require('./routes/plataformas'));

const Juego = require('./models/juego');
app.get('/', async (req, res) => {
  try {
    const total = await Juego.countDocuments();
    res.render('index', { total });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al consultar el catálogo');
  }
});

app.use((req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Ruta no encontrada' });
  res.status(404).render('404');
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Conectado a MongoDB Atlas');
    app.listen(PORT, () => console.log(`Servidor iniciado en http://localhost:${PORT}`));
  })
  .catch(error => console.error('Error al conectar con MongoDB:', error.message));
