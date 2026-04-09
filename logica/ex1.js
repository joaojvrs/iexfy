const vendas = [
  { vendedor: 'Ana', valor: 1200, status: 'aprovado' },
  { vendedor: 'Bruno', valor: 850, status: 'cancelado' },
  { vendedor: 'Ana', valor: 3400, status: 'aprovado' },
  { vendedor: 'Carlos', valor: 2100, status: 'aprovado' },
  { vendedor: 'Bruno', valor: 1700, status: 'aprovado' },
  { vendedor: 'Ana', valor: 600, status: 'cancelado' },
];

function analisarVendas(vendas) {
  const aprovadas = vendas.filter((v) => v.status === 'aprovado');

  const totalGeral = aprovadas.reduce((acc, v) => acc + v.valor, 0);
  const ticketMedio = totalGeral / aprovadas.length;

  const totaisPorVendedor = aprovadas.reduce((acc, v) => {
    acc[v.vendedor] = (acc[v.vendedor] || 0) + v.valor;
    return acc;
  }, {});

  const ranking = Object.entries(totaisPorVendedor)
    .map(([vendedor, total]) => ({ vendedor, total }))
    .sort((a, b) => b.total - a.total);

  const topVendedor = ranking[0].vendedor;

  return { totalGeral, ticketMedio, topVendedor, ranking };
}

console.log(analisarVendas(vendas));