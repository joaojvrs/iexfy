# IEXFY — Painel de Oportunidades Comerciais

Aplicação fullstack desenvolvida como parte do teste técnico para a vaga de Desenvolvedor Júnior.
O projeto consiste em uma API REST em Node.js e uma interface em React para acompanhamento de oportunidades comerciais.

---

## Estrutura do Repositório

```
repositorio/
├── backend/    # API REST com Node.js e Express
├── frontend/   # Interface com React + Vite + Tailwind
├── logica/     # Exercícios de lógica em JavaScript
└── README.md
```

---

## Como Rodar o Projeto

### Pré-requisitos

- Node.js 18+
- npm

### Backend

```bash
cd backend
npm install
npm run dev
```

A API ficará disponível em `http://localhost:3001`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

A interface ficará disponível em `http://localhost:5173`.

> O frontend já está configurado com proxy para o backend, então não é necessário nenhuma configuração adicional de CORS.

---

## Funcionalidades

- Listagem de oportunidades com filtro por status
- Criação de novas oportunidades via formulário
- Atualização de status diretamente na tabela
- Remoção de oportunidades
- Card de resumo com totais por status e valor agregado
- Feedback visual para todas as ações (loading, sucesso, erro)

---

## Rotas da API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/oportunidades` | Lista todas, com filtro opcional por `status` e `cliente` |
| GET | `/oportunidades/:id` | Retorna uma oportunidade específica |
| POST | `/oportunidades` | Cria uma nova oportunidade |
| PATCH | `/oportunidades/:id` | Atualiza status ou valor |
| DELETE | `/oportunidades/:id` | Remove uma oportunidade |
| GET | `/dashboard/resumo` | Retorna totais por status e valor agregado |

---

## Decisões Técnicas

**Dados em memória**
Optei por usar um array em memória no backend ao invés de banco de dados. Para o escopo do teste isso é suficiente e mantém o projeto simples de rodar sem dependências externas. Os dados são perdidos ao reiniciar o servidor, o que é esperado nesse contexto.

**useReducer no frontend**
O gerenciamento de estado foi feito com `useReducer` encapsulado em um hook customizado (`useOportunidades`). Achei mais organizado do que empilhar vários `useState`, especialmente por ter vários estados relacionados como loading, erro, toast e os dados em si.

**Proxy no Vite**
Configurei o proxy no `vite.config.js` para redirecionar as chamadas de API do frontend para o backend local. Isso evita problemas de CORS em desenvolvimento e mantém as chamadas limpas, sem precisar hardcodar a URL do backend no código.

**Validação no backend**
Toda validação de entrada está no próprio handler de cada rota, com mensagens de erro descritivas e status HTTP adequados (400 para dados inválidos, 404 para não encontrado).

---

## O que eu melhoraria com mais tempo

- Adicionar banco de dados (PostgreSQL ou SQLite) para persistência real dos dados
- Paginação na listagem de oportunidades
- Testes automatizados no backend com Jest ou Vitest
- Confirmação antes de remover uma oportunidade
- Campo de busca por nome do cliente no frontend
- Autenticação básica para proteger as rotas da API