const express = require('express');
const { loggerMiddleware } = require('./middlewares/logger');
const oportunidadesRoutes = require('./routes/oportunidades');
const dashboardRoutes = require('./routes/dashboard');

const app = express();

app.use(express.json());
app.use(loggerMiddleware);

app.use('/oportunidades', oportunidadesRoutes);
app.use('/dashboard', dashboardRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ erro: 'Erro interno do servidor' });
});

module.exports = app;