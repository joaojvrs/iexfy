const categorias = [
  { id: 1, nome: 'Software', filhos: [
    { id: 2, nome: 'CRM', filhos: [] },
    { id: 3, nome: 'ERP', filhos: [
      { id: 4, nome: 'Financeiro', filhos: [] },
      { id: 5, nome: 'Estoque', filhos: [] },
    ]},
  ]},
  { id: 6, nome: 'Serviços', filhos: [
    { id: 7, nome: 'Consultoria', filhos: [] },
  ]},
];

function listarTodos(categorias) {
  return categorias.reduce((acc, { id, nome, filhos }) => {
    acc.push({ id, nome });
    if (filhos.length > 0) {
      acc.push(...listarTodos(filhos));
    }
    return acc;
  }, []);
}

console.log(listarTodos(categorias));