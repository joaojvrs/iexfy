const STATUS_LABELS = { aberta: 'Abertas', ganha: 'Ganhas', perdida: 'Perdidas' };
const STATUS_CORES = {
  aberta: 'border-blue-500 text-blue-600',
  ganha: 'border-green-500 text-green-600',
  perdida: 'border-red-400 text-red-500',
};

function formatarValor(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export default function ResumoCards({ resumo }) {
  if (!resumo) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
      {Object.entries(resumo.porStatus).map(([status, dados]) => (
        <div
          key={status}
          className={`bg-white rounded-xl border-l-4 p-4 shadow-sm ${STATUS_CORES[status]}`}
        >
          <p className="text-sm text-gray-500 mb-1">{STATUS_LABELS[status]}</p>
          <p className="text-2xl font-bold">{dados.quantidade}</p>
          <p className="text-sm text-gray-400 mt-1">{formatarValor(dados.valorTotal)}</p>
        </div>
      ))}
      <div className="bg-white rounded-xl border-l-4 border-gray-400 text-gray-600 p-4 shadow-sm">
        <p className="text-sm text-gray-500 mb-1">Total Geral</p>
        <p className="text-2xl font-bold">{resumo.total}</p>
        <p className="text-sm text-gray-400 mt-1">{formatarValor(resumo.valorTotalGeral)}</p>
      </div>
    </div>
  );
}