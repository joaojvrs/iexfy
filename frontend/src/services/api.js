const BASE_URL = '/oportunidades';
const DASHBOARD_URL = '/dashboard/resumo';

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!res.ok) {
    const erro = await res.json().catch(() => ({ erro: 'Erro desconhecido' }));
    throw new Error(erro.erro || 'Erro na requisição');
  }

  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  listar: (filtros = {}) => {
    const params = new URLSearchParams(filtros).toString();
    return request(`${BASE_URL}${params ? `?${params}` : ''}`);
  },
  criar: (dados) => request(BASE_URL, { method: 'POST', body: JSON.stringify(dados) }),
  atualizarStatus: (id, dados) =>
    request(`${BASE_URL}/${id}`, { method: 'PATCH', body: JSON.stringify(dados) }),
  remover: (id) => request(`${BASE_URL}/${id}`, { method: 'DELETE' }),
  resumo: () => request(DASHBOARD_URL),
};