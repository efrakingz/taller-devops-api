const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

const data = [
  { id: 1, nombre: 'Producto A', precio: 1500, stock: 50 },
  { id: 2, nombre: 'Producto B', precio: 2300, stock: 30 },
  { id: 3, nombre: 'Producto C', precio: 800, stock: 100 },
];

app.get('/data', (req, res) => {
  res.json({
    success: true,
    timestamp: new Date().toISOString(),
    service: 'api-service',
    port: PORT,
    items: data
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'api-service', port: PORT });
});

app.listen(PORT, () => {
  console.log(`API Service corriendo en puerto ${PORT}`);
});
