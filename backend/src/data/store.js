const { v4: uuidv4 } = require('uuid');

const oportunidades = [
  {
    id: uuidv4(),
    cliente: 'Empresa Alpha',
    valor: 15000,
    status: 'aberta',
    criadaEm: new Date('2025-03-10').toISOString(),
  },
  {
    id: uuidv4(),
    cliente: 'Empresa Beta',
    valor: 32000,
    status: 'ganha',
    criadaEm: new Date('2025-03-15').toISOString(),
  },
  {
    id: uuidv4(),
    cliente: 'Empresa Gamma',
    valor: 8000,
    status: 'perdida',
    criadaEm: new Date('2025-03-20').toISOString(),
  },
];

module.exports = { oportunidades };