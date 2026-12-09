require('dotenv').config();

const mongoose = require('mongoose');
const Juego = require('./models/juego');

const juegosIniciales = [
  {
    titulo: 'Mario Kart 8 Deluxe',
    plataforma: 'Switch',
    precio: 49.99
  },
  {
    titulo: 'Minecraft',
    plataforma: 'PC',
    precio: 26.95
  },
  {
    titulo: 'EA Sports FC 26',
    plataforma: 'PS5',
    precio: 69.99
  },
  {
    titulo: 'Stardew Valley',
    plataforma: 'PC',
    precio: 13.99
  },
  {
    titulo: 'Zelda: Tears of the Kingdom',
    plataforma: 'Switch',
    precio: 59.99
  },
  {
    titulo: 'Hollow Knight',
    plataforma: 'PC',
    precio: 14.99
  }
];

async function insertarJuegos() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const total = await Juego.countDocuments();

    if (total === 0) {
      await Juego.insertMany(juegosIniciales);
      console.log('Se han insertado los seis juegos iniciales.');
    } else {
      console.log('Ya existen juegos en la colección. No se han insertado.');
    }

  } catch (error) {
    console.error('Error al insertar los juegos:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

insertarJuegos();
