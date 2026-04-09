import { useState } from 'react';
import { useOportunidades } from './hooks/useOportunidades';
import ResumoCards from './components/ResumoCards';
import FiltroStatus from './components/FiltroStatus';
import TabelaOportunidades from './components/TabelaOportunidades';
import ModalNovaOportunidade from './components/ModalNovaOportunidade';
import FeedbackToast from './components/FeedbackToast';

export default function App() {
  const { oportunidades, resumo, filtroStatus, loading, toast, setFiltro, criar, atualizarStatus, remover } =
    useOportunidades();

  const [modalAberto, setModalAberto] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Painel de Oportunidades</h1>
          <p className="text-xs text-gray-400 mt-0.5">IEXFY — Gestão Comercial</p>
        </div>
        <button
          onClick={() => setModalAberto(true)}
          className="px-4 py-2 bg-gray-800 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors"
        >
          + Nova Oportunidade
        </button>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <ResumoCards resumo={resumo} />

        <div className="flex items-center justify-between mb-2">
          <FiltroStatus filtroAtivo={filtroStatus} onChange={setFiltro} />
        </div>

        {loading ? (
          <p className="text-center text-gray-400 py-12">Carregando...</p>
        ) : (
          <TabelaOportunidades
            oportunidades={oportunidades}
            onAtualizarStatus={atualizarStatus}
            onRemover={remover}
          />
        )}
      </main>

      {modalAberto && (
        <ModalNovaOportunidade
          onCriar={criar}
          onFechar={() => setModalAberto(false)}
        />
      )}

      <FeedbackToast toast={toast} />
    </div>
  );
}