
// CONSULTAR UN JUEGO POR ID
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).send('Juego no encontrado');
    }

    const juego = await Juego.findById(req.params.id);

    if (!juego) {
      return res.status(404).send('Juego no encontrado');
    }

    res.render('detalle', { juego });

  } catch (error) {
    console.error(error);
    res.status(500).send('Error al consultar el juego');
  }
});

// ELIMINAR UN JUEGO
router.delete('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({
        mensaje: 'Juego no encontrado'
      });
    }

    const juego = await Juego.findByIdAndDelete(req.params.id);

    if (!juego) {
      return res.status(404).json({
        mensaje: 'Juego no encontrado'
      });
    }

    res.json({
      mensaje: 'Juego eliminado correctamente'
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      mensaje: 'Error al eliminar el juego'
    });
  }
});
