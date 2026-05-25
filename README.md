# 💰 Saldo — Finanças Pessoais

Web app de gestão financeira pessoal: registre receitas e despesas, categorize cada
lançamento e acompanhe um dashboard com resumo mensal (receitas, despesas e saldo),
gráfico por categoria, filtros, busca e exportação em CSV.

Construído conforme o PRD do projeto **Finanças Pessoais App** (NoCodeStartup · Trilha Claude Code).

---

## ✨ Funcionalidades

- **Autenticação** com e-mail e senha (Supabase Auth) e proteção de rotas via proxy/middleware
- **Dashboard** com cards de Receitas, Despesas e Saldo + gráfico de pizza por categoria (Recharts)
- **CRUD de transações** — criar, editar e excluir (descrição, valor, data, tipo, categoria)
- **Categorias** pré-definidas: Alimentação, Transporte, Moradia, Lazer, Saúde, Educação, Salário, Freelance, Outros
- **Filtros e busca** — por mês/ano, por categoria e por descrição
- **Exportação CSV** das transações filtradas (compatível com Excel pt-BR)
- **Responsivo / mobile-first** — sidebar no desktop, navegação inferior no celular
- **Landing page** de apresentação do produto
- **Segurança por linha (RLS)** — cada usuário só acessa as próprias transações

---

## 🧱 Stack

| Camada       | Tecnologia                                            |
| ------------ | ----------------------------------------------------- |
| Frontend     | Next.js 16 (App Router) · React 19 · TypeScript       |
| Estilo / UI  | Tailwind CSS v4 · componentes no estilo shadcn/ui     |
| Gráficos     | Recharts                                              |
| Backend/BaaS | Supabase (PostgreSQL + Auth + Row Level Security)     |
| Deploy       | Vercel (CI/CD via GitHub)                             |

---

## 🚀 Configuração do zero

### 1. Pré-requisitos

- Node.js 20+ e npm
- Uma conta gratuita em [supabase.com](https://supabase.com)

### 2. Instalar dependências

```bash
npm install
```

### 3. Criar o projeto no Supabase

1. Acesse [app.supabase.com](https://app.supabase.com) → **New project**.
2. Escolha um nome, uma senha de banco e uma região (ex.: `South America (São Paulo)`).
3. Aguarde o provisionamento (~2 min).

### 4. Criar a tabela e as políticas (RLS)

1. No painel do Supabase, abra **SQL Editor** → **New query**.
2. Cole todo o conteúdo de [`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql).
3. Clique em **Run**. Isso cria a tabela `transactions`, os índices e as políticas de RLS.

### 5. Configurar as variáveis de ambiente

1. No Supabase, vá em **Project Settings → API** (ou **Data API / API Keys**).
2. Copie a **Project URL** e a chave **anon / publishable**.
3. Na raiz do projeto, crie o arquivo `.env.local` a partir do exemplo:

   ```bash
   cp .env.local.example .env.local
   ```

4. Preencha:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon
   ```

   > ⚠️ Use apenas a chave **anon/publishable** — nunca a `service_role` no frontend.

### 6. (Opcional) Confirmação de e-mail

Por padrão o Supabase exige confirmação de e-mail no cadastro. Para testar mais rápido
durante o desenvolvimento, vá em **Authentication → Providers → Email** e desative
**"Confirm email"**. Em produção, mantenha ativado — o app já trata o fluxo de
confirmação na rota `/auth/callback`.

### 7. Rodar localmente

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

---

## 📜 Scripts

| Comando         | O que faz                                   |
| --------------- | ------------------------------------------- |
| `npm run dev`   | Servidor de desenvolvimento                 |
| `npm run build` | Build de produção                           |
| `npm run start` | Sobe o build de produção                    |
| `npm run lint`  | Verificação de lint (ESLint)                |

---

## ☁️ Deploy na Vercel

1. Suba o projeto para um repositório no GitHub.
2. Em [vercel.com](https://vercel.com), **Add New → Project** e importe o repositório.
3. Em **Environment Variables**, adicione `NEXT_PUBLIC_SUPABASE_URL` e
   `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. **Deploy.** A cada `push` na branch principal, a Vercel publica automaticamente.
5. No Supabase, em **Authentication → URL Configuration**, defina o **Site URL** com a
   URL da Vercel e adicione `https://SEU-APP.vercel.app/auth/callback` em **Redirect URLs**.

---

## 🗂️ Estrutura do projeto

```
app/
  (auth)/             # login e cadastro (layout próprio)
  (app)/              # área autenticada (dashboard, transações) + shell
  auth/callback/      # troca o código de confirmação por sessão
  auth/signout/       # encerra a sessão
  page.tsx            # landing page
  layout.tsx          # layout raiz (fontes, Toaster)
  globals.css         # design tokens (tema claro/escuro) + utilitários
components/
  ui/                 # componentes base (estilo shadcn/ui)
  shell/              # sidebar, navegação mobile, menu do usuário
  dashboard/          # cards de resumo, gráfico por categoria
  transactions/       # formulário, lista, filtros, exportação
  auth/               # formulário de login/cadastro
lib/
  supabase/           # clients (browser/server) e proxy de sessão
  actions/            # server actions de CRUD
  transactions.ts     # consultas e agregações
  categories.ts       # categorias, cores e ícones
  format.ts           # formatação BRL / datas (pt-BR)
supabase/
  migrations/         # schema SQL (tabela + RLS)
proxy.ts              # proteção de rotas (Next 16 proxy/middleware)
```

---

## 🔐 Segurança

- Toda transação é vinculada ao `user_id` autenticado.
- O **Row Level Security** do Postgres garante, no nível do banco, que cada usuário só
  leia, crie, edite e exclua as próprias transações — mesmo que o frontend seja contornado.

---

Desenvolvido com **Claude Code** como agente de codificação.
