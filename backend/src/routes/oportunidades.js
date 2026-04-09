const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { oportunidades } = require('../data/store');

const router = express.Router();

const STATUS_VALIDOS = ['aberta', 'ganha', 'perdida'];

// GET /oportunidades
router.get('/', (req, res) => {
  const { status, cliente } = req.query;
  let resultado = [...oportunidades];

  if (status) {
    if (!STATUS_VALIDOS.includes(status)) {
      return res.status(400).json({ erro: `Status inválido. Use: ${STATUS_VALIDOS.join(', ')}` });
    }
    resultado = resultado.filter((o) => o.status === status);
  }

  if (cliente) {
    resultado = resultado.filter((o) =>
      o.cliente.toLowerCase().includes(cliente.toLowerCase())
    );
  }

  res.json(resultado);
});

// GET /oportunidades/:id
router.get('/:id', (req, res) => {
  const oportunidade = oportunidades.find((o) => o.id === req.params.id);

  if (!oportunidade) {
    return res.status(404).json({ erro: 'Oportunidade não encontrada' });
  }

  res.json(oportunidade);
});

// POST /oportunidades
router.post('/', (req, res) => {
  const { cliente, valor, status } = req.body;

  if (!cliente || typeof cliente !== 'string' || cliente.trim() === '') {
    return res.status(400).json({ erro: 'Campo "cliente" é obrigatório e deve ser uma string' });
  }

  if (valor === undefined || typeof valor !== 'number' || valor <= 0) {
    return res.status(400).json({ erro: 'Campo "valor" é obrigatório e deve ser um número positivo' });
  }

  if (!status || !STATUS_VALIDOS.includes(status)) {
    return res.status(400).json({ erro: `Campo "status" é obrigatório. Use: ${STATUS_VALIDOS.join(', ')}` });
  }

  const nova = {
    id: uuidv4(),
    cliente: cliente.trim(),
    valor,
    status,
    criadaEm: new Date().toISOString(),
  };

  oportunidades.push(nova);
  res.status(201).json(nova);
});

// PATCH /oportunidades/:id
router.patch('/:id', (req, res) => {
  const oportunidade = oportunidades.find((o) => o.id === req.params.id);

  if (!oportunidade) {
    return res.status(404).json({ erro: 'Oportunidade não encontrada' });
  }

  const { status, valor } = req.body;

  if (status !== undefined) {
    if (!STATUS_VALIDOS.includes(status)) {
      return res.status(400).json({ erro: `Status inválido. Use: ${STATUS_VALIDOS.join(', ')}` });
    }
    oportunidade.status = status;
  }

  if (valor !== undefined) {
    if (typeof valor !== 'number' || valor <= 0) {
      return res.status(400).json({ erro: 'Campo "valor" deve ser um número positivo' });
    }
    oportunidade.valor = valor;
  }

  if (status === undefined && valor === undefined) {
    return res.status(400).json({ erro: 'Informe ao menos "status" ou "valor" para atualizar' });
  }

  res.json(oportunidade);
});

// DELETE /oportunidades/:id
router.delete('/:id', (req, res) => {
  const index = oportunidades.findIndex((o) => o.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ erro: 'Oportunidade não encontrada' });
  }

  oportunidades.splice(index, 1);
  res.status(204).send();
});

module.exports = router;