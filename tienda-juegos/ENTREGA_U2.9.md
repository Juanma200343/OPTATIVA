# Práctica U2.9 · GameZone: API REST de juegos

## Archivos añadidos/modificados
- `routes/api.js`: API REST completa con GET, filtros, POST, PUT y DELETE.
- `models/juego.js`: validaciones y título único mediante índice.
- `cliente/`: cliente Express en el puerto 4200 y frontend con `fetch`.
- `api.http`: peticiones para REST Client.
- `app.js`: montaje de API y CORS restringido a `http://localhost:4200`.
- `routes/juegos.js`: restaurada la ruta EJS que estaba incompleta en el ZIP recibido.

## Puesta en marcha
1. Copia `.env.example` como `.env` y sustituye la URI por la de tu MongoDB Atlas.
2. En Atlas deja los seis juegos indicados en el enunciado. Si la colección tiene títulos repetidos, resuélvelos antes de crear el índice único.
3. Ejecuta `npm install`.
4. Terminal 1: `npm run dev`.
5. Terminal 2: `npm run cliente`.
6. Abre `http://localhost:4200`.
7. Para probar REST Client, abre `api.http` en VS Code con la extensión REST Client. Ejecuta primero `POST Crear Celeste` y después las peticiones que usan `nuevo.response.body._id`.

## Respuestas a las preguntas

### Ejercicio 1: ¿por qué `?plataforma=Xbox` responde 200 con `[]` y no 404?
Porque la petición se ha procesado correctamente y la consulta es válida, pero no hay documentos que coincidan con ese filtro. El 404 se reserva para un recurso individual solicitado que no existe; una colección vacía es una respuesta válida del listado.

### Ejercicio 2: si quitas `returnDocument: 'after'`, ¿qué precio devuelve el PUT de 9.99? ¿Se ha guardado el cambio?
En la configuración habitual de Mongoose, `findByIdAndUpdate` devuelve por defecto el documento anterior a la actualización (`before`), por lo que la respuesta mostraría el precio anterior. El cambio sí queda guardado en MongoDB; lo que cambia es el documento que devuelve la operación. `returnDocument: 'after'` hace que se devuelva el documento ya actualizado.

### Ejercicio 3: ¿por qué REST Client sí obtiene los juegos y el navegador no?
REST Client no aplica la política de mismo origen del navegador. La página del cliente se sirve desde `http://localhost:4200` y la API desde `http://localhost:3000`; al tener puertos distintos son orígenes diferentes. El navegador bloquea el acceso a la respuesta si la API no autoriza ese origen mediante CORS.

### Ejercicio 3: ¿por qué `127.0.0.1:4200` vuelve a dar error CORS?
Porque el origen autorizado se ha configurado exactamente como `http://localhost:4200`. `http://127.0.0.1:4200` tiene otro host, así que es un origen distinto y no está permitido por esa configuración.

## Capturas pendientes de ejecución real
Las capturas de REST Client, consola y pestaña Red deben obtenerse ejecutando el proyecto contra tu MongoDB Atlas. No se incluyen imágenes simuladas como si fueran resultados reales. El PDF de entrega debe incorporar las evidencias de las filas de comprobación de las páginas 1–4 del enunciado.
