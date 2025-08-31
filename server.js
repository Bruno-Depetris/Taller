// const express = require('express');
// const path = require('path');

// const app = express();
// const PORT = process.env.PORT || 3000;



// app.get('/', (req, res) => {
//   res.sendFile(path.join(__dirname, 'public', 'index.html'));
// });

// app.get('/api/repuestos', (req, res) => {
//   res.sendFile(path.join(__dirname, 'src/views', 'Repuestos.html'));
// });

// const clientesRoutes = require('./src/routes/clientes.routes');
// app.use(express.json());
// app.use('/api/clientes', clientesRoutes); // usa tu controller y service

// app.get('/api/servicios', (req, res) => {
//   res.sendFile(path.join(__dirname, 'src/views', 'Servicios.html'));
// });
// app.get('/api/reparaciones', (req, res) => {
//   res.sendFile(path.join(__dirname, 'src/views', 'Reparaciones.html'));
// });






// // Rutas (ejemplo de API)
// // const repuestosRoutes = require('./src/routes/repuestos.routes');
// // app.use('/api/repuestos', repuestosRoutes);

// // Servidor en marcha
// app.listen(PORT, () => {
//   console.log(`Servidor corriendo en http://localhost:${PORT}`);
// });

const express = require('express');
const path = require('path');
const clientesRoutes = require('./src/routes/clientes.routes'); // tu router de clientes
const repuestosRoutes = require('./src/routes/repuestos.routes'); // tu router de repuestos

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para JSON
app.use(express.json());

// Servir archivos estáticos (CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

// Endpoints HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API
app.use('/api/clientes', clientesRoutes);
app.use('/api/repuestos', repuestosRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
