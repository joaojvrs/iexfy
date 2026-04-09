import { useState } from 'react';

const initialForm = { cliente: '', valor: '', status: 'aberta' };

export default function ModalNovaOportunidade({ onCriar, onFechar }) {
  const [form, setForm] = useState(initialForm);
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    setErro('');

    if (!form.cliente.trim()) return setErro('Informe o nome do cliente.');
    if (!form.valor || isNaN(form.valor) || Number(form.valor) <= 0)
      return setErro('Informe um valor válido.');

    setLoading(true);
    await onCriar({ ...form, valor: Number(form.valor) });
    setLoading(false);
    onFechar();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Nova Oportunidade</h2>

        <div className="flex flex-col gap-3">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Cliente</label>
            <input
              name="cliente"
              value={form.cliente}
              onChange={handleChange}
              placeholder="Nome do cliente"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-1 block">Valor (R$)</label>
            <input
              name="valor"
              value={form.valor}
              onChange={handleChange}
              placeholder="0"
              type="number"
              min="0"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-1 block">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              <option value="aberta">Aberta</option>
              <option value="ganha">Ganha</option>
              <option value="perdida">Perdida</option>
            </select>
          </div>

          {erro && <p className="text-xs text-red-500">{erro}</p>}
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <button
            onClick={onFechar}
            className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-4 py-2 text-sm bg-gray-800 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Salvando...' : 'Criar'}
          </button>
        </div>
      </div>
    </div>
  );
}