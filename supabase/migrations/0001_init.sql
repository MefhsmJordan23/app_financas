-- ============================================================
-- Saldo · Finanças Pessoais — Schema inicial
-- Cole este script no SQL Editor do Supabase e execute (Run).
-- ============================================================

-- 1) Tipo de transação (receita / despesa)
do $$
begin
  if not exists (select 1 from pg_type where typname = 'transaction_type') then
    create type public.transaction_type as enum ('income', 'expense');
  end if;
end$$;

-- 2) Tabela de transações
create table if not exists public.transactions (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  description text not null check (char_length(description) between 1 and 120),
  amount      numeric(12, 2) not null check (amount >= 0),
  type        public.transaction_type not null,
  category    text not null check (
                category in (
                  'alimentacao', 'transporte', 'moradia', 'lazer', 'saude',
                  'educacao', 'salario', 'freelance', 'outros'
                )
              ),
  date        date not null default current_date,
  created_at  timestamptz not null default now()
);

-- 3) Índices para as consultas mais comuns (por usuário, ordenado por data)
create index if not exists transactions_user_date_idx
  on public.transactions (user_id, date desc);

create index if not exists transactions_user_category_idx
  on public.transactions (user_id, category);

-- 4) Row Level Security — cada usuário só enxerga e gerencia o que é seu
alter table public.transactions enable row level security;

drop policy if exists "transactions_select_own" on public.transactions;
create policy "transactions_select_own"
  on public.transactions for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "transactions_insert_own" on public.transactions;
create policy "transactions_insert_own"
  on public.transactions for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "transactions_update_own" on public.transactions;
create policy "transactions_update_own"
  on public.transactions for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "transactions_delete_own" on public.transactions;
create policy "transactions_delete_own"
  on public.transactions for delete
  to authenticated
  using (auth.uid() = user_id);
