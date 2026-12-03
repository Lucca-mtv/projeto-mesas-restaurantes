# projeto-mesas-restaurantes

Projeto criado para estudo com foco em JavaScript e React.

Sistema simples de restaurante: o usuário cria uma conta, faz login e vê a lista de mesas com o número, o responsável e o status de cada uma.

## Funcionalidades

- Cadastro de usuário (nome, e-mail, senha e confirmação de senha), com mensagens de erro por campo
- Login com token temporário (expira em 2 horas) salvo no `localStorage`
- Limite de 5 tentativas de login por minuto
- Lista de mesas, acessível apenas para usuários logados
- Saudação com o nome do usuário logado
- Logout, que invalida o token no servidor
- Redirecionamentos automáticos:
  - sem login, quem tenta abrir as mesas volta para o login
  - quem já está logado e abre o login vai direto para as mesas
  - com o token expirado, o usuário volta ao login com um aviso

## Tecnologias

| Parte | Tecnologias |
|---|---|
| Back-end | [AdonisJS 7](https://adonisjs.com/), TypeScript, Lucid ORM, SQLite, VineJS (validação), autenticação por access token |
| Front-end | [React 19](https://react.dev/), TypeScript, Vite, React Router |

## Estrutura

```
.
├── projeto-restaurante/   → back-end (API AdonisJS)
│   ├── app/controllers/   → login, cadastro, logout, usuário logado e mesas
│   ├── app/validators/    → regras de validação do cadastro e do login
│   └── database/data/     → mesas.json (lista estática de mesas)
└── frontend/              → front-end (React)
    └── src/
        ├── pages/         → Login, Cadastro, Mesas, Página não encontrada
        ├── services/      → chamadas à API
        └── components/    → rotas protegidas e públicas
```

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org/) 24 ou mais recente.

O back-end e o front-end rodam ao mesmo tempo, cada um em um terminal.

### 1. Back-end

```bash
cd projeto-restaurante
npm install
cp .env.example .env
node ace generate:key
node ace migration:run
npm run dev
```

A API fica em `http://localhost:3333`.

### 2. Front-end

Em outro terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Abra `http://localhost:5173` no navegador, clique em **Novo Usuário**, crie uma conta e faça login.

> No Windows (PowerShell ou CMD), troque `cp` por `copy`.

## Rotas da API

| Método | Rota | Precisa de login | Descrição |
|---|---|---|---|
| POST | `/cadastro` | Não | Cria um usuário |
| POST | `/login` | Não | Devolve o token de acesso |
| POST | `/logout` | Sim | Invalida o token atual |
| GET | `/me` | Sim | Dados do usuário logado |
| GET | `/mesas` | Sim | Lista de mesas |

Nas rotas que precisam de login, envie o header `Authorization: Bearer <token>`.

As mesas vêm do arquivo [`projeto-restaurante/database/data/mesas.json`](projeto-restaurante/database/data/mesas.json). Para mudar as mesas, edite esse arquivo.
