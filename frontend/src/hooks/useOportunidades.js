import { useReducer, useEffect, useCallback } from 'react';
import { api } from '../services/api';

const initialState = {
  oportunidades: [],
  resumo: null,
  filtroStatus: '',
  loading: false,
  erro: null,
  toast: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_OPORTUNIDADES':
      return { ...state, oportunidades: action.payload, loading: false };
    case 'SET_RESUMO':
      return { ...state, resumo: action.payload };
    case 'SET_FILTRO':
      return { ...state, filtroStatus: action.payload };
    case 'SET_ERRO':
      return { ...state, erro: action.payload, loading: false };
    case 'SET_TOAST':
      return { ...state, toast: action.payload };
    default:
      return state;
  }
}

export function useOportunidades() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const carregarDados = useCallback(async (filtroStatus = '') => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const filtros = filtroStatus ? { status: filtroStatus } : {};
      const [oportunidades, resumo] = await Promise.all([
        api.listar(filtros),
        api.resumo(),
      ]);
      dispatch({ type: 'SET_OPORTUNIDADES', payload: oportunidades });
      dispatch({ type: 'SET_RESUMO', payload: resumo });
    } catch (err) {
      dispatch({ type: 'SET_ERRO', payload: err.message });
    }
  }, []);

  useEffect(() => {
    carregarDados();
  }, [carregarDados]);

  const mostrarToast = (mensagem, tipo = 'sucesso') => {
    dispatch({ type: 'SET_TOAST', payload: { mensagem, tipo } });
    setTimeout(() => dispatch({ type: 'SET_TOAST', payload: null }), 3000);
  };

  const setFiltro = (status) => {
    dispatch({ type: 'SET_FILTRO', payload: status });
    carregarDados(status);
  };

  const criar = async (dados) => {
    try {
      await api.criar(dados);
      await carregarDados(state.filtroStatus);
      mostrarToast('Oportunidade criada com sucesso!');
    } catch (err) {
      mostrarToast(err.message, 'erro');
    }
  };

  const atualizarStatus = async (id, status) => {
    try {
      await api.atualizarStatus(id, { status });
      await carregarDados(state.filtroStatus);
      mostrarToast('Status atualizado!');
    } catch (err) {
      mostrarToast(err.message, 'erro');
    }
  };

  const remover = async (id) => {
    try {
      await api.remover(id);
      await carregarDados(state.filtroStatus);
      mostrarToast('Oportunidade removida.');
    } catch (err) {
      mostrarToast(err.message, 'erro');
    }
  };

  return { ...state, setFiltro, criar, atualizarStatus, remover };
}