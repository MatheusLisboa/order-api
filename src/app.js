const express = require('express');
const app = express();

// Middleware para parsear JSON no body das requisições
app.use(express.json());

// Rotas
app.use('/auth', require('./routes/authRoutes'));
app.use('/order', require('./routes/orderRoutes'));

// Rota raiz — health check
app.get('/', (req, res) => {
  res.json({ message: 'Order API funcionando!' });
});

// Handler para rotas não encontradas
app.use((req, res) => {
  res.status(404).json({ message: 'Rota não encontrada' });
});

// Handler global de erros
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Erro interno do servidor', error: err.message });
});

module.exports = app;
