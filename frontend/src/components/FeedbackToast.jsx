export default function FeedbackToast({ toast }) {
  if (!toast) return null;

  const cores = {
    sucesso: 'bg-green-600',
    erro: 'bg-red-500',
  };

  return (
    <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-white text-sm shadow-lg ${cores[toast.tipo] ?? 'bg-gray-700'}`}>
      {toast.mensagem}
    </div>
  );
}