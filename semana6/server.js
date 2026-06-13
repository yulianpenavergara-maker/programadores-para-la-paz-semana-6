const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.post('/incidencia', (req, res) => {
  const data = req.body;
  res.status(201).json({ mensaje: 'Incidencia recibida', data });
});

app.get('/incidencia', (req, res) => {
  res.status(200).json({ mensaje: 'Listado de incidencias', data: [] });
});

app.listen(port, () => {
  console.log(`Servidor ejecutándose en puerto ${port}`);
});