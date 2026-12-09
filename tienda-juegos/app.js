
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// MIDDLEWARES
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ARCHIVOS ESTÁTICOS
app.use(express.static(path.join(__dirname, 'public')));

// CONFIGURACIÓN EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// RUTAS
app.use('/juegos', require('./routes/juegos'));

const Juego = require('./models/juego');

// PÁGINA PRINCIPAL
app.get('/', async (req, res) => {
  try {
    const total = await Juego.countDocuments();

    res.render('index', {
      total
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al consultar el catálogo');
  }
});

// CONEXIÓN A MONGODB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Conectado a MongoDB Atlas');

    app.listen(PORT, () => {
      console.log(`Servidor iniciado en http://localhost:${PORT}`);
    });
  })
  .catch(error => {
    console.error('Error al conectar con MongoDB:', error.message);
  });
