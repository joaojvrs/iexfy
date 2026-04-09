const express = require('express');
const { oportunidades } = require('../data/store');

const router = express.Router();

// GET /dashboard/resumo
router.get('/resumo', (req, res) => {
  const resumo = oportunidades.reduce(
    (acc, o) => {
      acc.total++;
      acc.porStatus[o.status].quantidade++;
      acc.porStatus[o.status].valorTotal += o.valor;
      acc.valorTotalGeral += o.valor;
      return acc;
    },
    {
      total: 0,
      valorTotalGeral: 0,
      porStatus: {
        aberta:  { quantidade: 0, valorTotal: 0 },
        ganha:   { quantidade: 0, valorTotal: 0 },
        perdida: { quantidade: 0, valorTotal: 0 },
      },
    }
  );

  res.json(resumo);
});

module.exports = router;