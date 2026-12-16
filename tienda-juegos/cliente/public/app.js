const API = 'http://localhost:3000/api/juegos';
const formulario = document.querySelector('#formulario');
const cuerpo = document.querySelector('#juegos');
const total = document.querySelector('#total');
const cajaError = document.querySelector('#error');

function mostrarError(mensaje) {
  cajaError.textContent = mensaje;
  cajaError.classList.remove('d-none');
}
function limpiarError() {
  cajaError.textContent = '';
  cajaError.classList.add('d-none');
}

async function cargar() {
  try {
    const respuesta = await fetch(API);
    const juegos = await respuesta.json();
    if (!respuesta.ok) throw new Error(juegos.error || 'Error al cargar los juegos');
    limpiarError();
    total.textContent = `Total: ${juegos.length} juegos`;
    cuerpo.replaceChildren();
    juegos.forEach(juego => {
      const fila = document.createElement('tr');
      for (const valor of [juego.titulo, juego.plataforma, `${Number(juego.precio).toFixed(2)} €`]) {
        const celda = document.createElement('td'); celda.textContent = valor; fila.appendChild(celda);
      }
      const celdaAccion = document.createElement('td');
      const boton = document.createElement('button'); boton.className = 'btn btn-danger btn-sm'; boton.textContent = 'Borrar'; boton.dataset.id = juego._id;
      celdaAccion.appendChild(boton); fila.appendChild(celdaAccion); cuerpo.appendChild(fila);
    });
  } catch (error) {
    total.textContent = 'Total: 0 juegos'; cuerpo.replaceChildren();
    mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)');
  }
}

formulario.addEventListener('submit', async event => {
  event.preventDefault(); limpiarError();
  const datos = Object.fromEntries(new FormData(formulario));
  if (datos.precio !== '') datos.precio = Number(datos.precio);
  try {
    const respuesta = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) });
    const resultado = respuesta.status === 201 ? null : await respuesta.json();
    if (respuesta.status !== 201) return mostrarError(resultado.error || 'No se pudo crear el juego');
    formulario.reset(); await cargar();
  } catch (error) { mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)'); }
});

cuerpo.addEventListener('click', async event => {
  const boton = event.target.closest('button[data-id]');
  if (!boton || !confirm('¿Seguro que quieres borrar este juego?')) return;
  limpiarError();
  try {
    const respuesta = await fetch(`${API}/${boton.dataset.id}`, { method: 'DELETE' });
    if (respuesta.status === 204) return cargar();
    const resultado = await respuesta.json(); mostrarError(resultado.error || 'No se pudo borrar el juego');
  } catch (error) { mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)'); }
});

cargar();
