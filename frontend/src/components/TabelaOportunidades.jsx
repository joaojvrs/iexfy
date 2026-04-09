const STATUS_BADGE = {
  aberta: 'bg-blue-100 text-blue-700',
  ganha: 'bg-green-100 text-green-700',
  perdida: 'bg-red-100 text-red-600',
};

const STATUS_OPCOES = ['aberta', 'ganha', 'perdida'];

function formatarValor(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function formatarData(iso) {
  return new Date(iso).toLocaleDateString('pt-BR');
}

export default function TabelaOportunidades({ oportunidades, onAtualizarStatus, onRemover }) {
  if (oportunidades.length === 0) {
    return <p className="text-gray-400 text-center py-12">Nenhuma oportunidade encontrada.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-xl shadow-sm">
      <table className="w-full bg-white text-sm">
        <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
          <tr>
            <th className="px-4 py-3 text-left">Cliente</th>
            <th className="px-4 py-3 text-left">Valor</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-left">Data</th>
            <th className="px-4 py-3 text-left">Ações</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {oportunidades.map((op) => (
            <tr key={op.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 font-medium text-gray-800">{op.cliente}</td>
              <td className="px-4 py-3 text-gray-600">{formatarValor(op.valor)}</td>
              <td className="px-4 py-3">
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${STATUS_BADGE[op.status]}`}>
                  {op.status}
                </span>
              </td>
              <td className="px-4 py-3 text-gray-400">{formatarData(op.criadaEm)}</td>
              <td className="px-4 py-3 flex items-center gap-2">
                <select
                  value={op.status}
                  onChange={(e) => onAtualizarStatus(op.id, e.target.value)}
                  className="text-xs border border-gray-200 rounded px-2 py-1 text-gray-600 focus:outline-none focus:ring-1 focus:ring-gray-400"
                >
                  {STATUS_OPCOES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <button
                  onClick={() => onRemover(op.id)}
                  className="text-xs text-red-400 hover:text-red-600 transition-colors"
                >
                  Remover
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}