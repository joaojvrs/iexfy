const OPCOES = [
  { valor: '', label: 'Todos' },
  { valor: 'aberta', label: 'Aberta' },
  { valor: 'ganha', label: 'Ganha' },
  { valor: 'perdida', label: 'Perdida' },
];

export default function FiltroStatus({ filtroAtivo, onChange }) {
  return (
    <div className="flex gap-2 flex-wrap mb-4">
      {OPCOES.map((op) => (
        <button
          key={op.valor}
          onClick={() => onChange(op.valor)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
            filtroAtivo === op.valor
              ? 'bg-gray-800 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {op.label}
        </button>
      ))}
    </div>
  );
}