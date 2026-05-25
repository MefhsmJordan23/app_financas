import type { Metadata } from "next";

import {
  getTransactions,
  summarize,
  parsePeriod,
  firstParam,
  type SearchParams,
} from "@/lib/transactions";
import { formatCurrency, formatMonthYear } from "@/lib/format";
import type { Transaction } from "@/lib/types";
import { PeriodPicker } from "@/components/period-picker";
import { TransactionFilters } from "@/components/transactions/transaction-filters";
import { TransactionsList } from "@/components/transactions/transactions-list";
import { NewTransactionButton } from "@/components/transactions/new-transaction-button";
import { ExportCsvButton } from "@/components/transactions/export-csv-button";

export const metadata: Metadata = {
  title: "Transações",
};

function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

export default async function TransactionsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const period = parsePeriod(params);
  const category = firstParam(params.category);
  const query = firstParam(params.q)?.trim() ?? "";

  let transactions: Transaction[] = await getTransactions(period);

  if (category && category !== "all") {
    transactions = transactions.filter((t) => t.category === category);
  }
  if (query) {
    const q = normalize(query);
    transactions = transactions.filter((t) =>
      normalize(t.description).includes(q),
    );
  }

  const summary = summarize(transactions);

  const periodLabel =
    period.month === null
      ? String(period.year)
      : formatMonthYear(period.year, period.month);
  const filenameMonth = period.month === null ? "ano" : String(period.month).padStart(2, "0");

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">
            Transações
          </h1>
          <p className="text-sm text-muted-foreground">{periodLabel}</p>
        </div>
        <div className="flex items-center gap-2">
          <PeriodPicker />
          <div className="hidden sm:block">
            <NewTransactionButton />
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex-1">
            <TransactionFilters />
          </div>
          <ExportCsvButton
            transactions={transactions}
            filename={`transacoes-${period.year}-${filenameMonth}`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-border pt-3 text-sm">
          <span className="text-muted-foreground">
            {summary.count}{" "}
            {summary.count === 1 ? "transação" : "transações"}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-income" />
            <span className="text-muted-foreground">Receitas</span>
            <span className="font-medium tabular text-income">
              {formatCurrency(summary.income)}
            </span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-expense" />
            <span className="text-muted-foreground">Despesas</span>
            <span className="font-medium tabular text-expense">
              {formatCurrency(summary.expense)}
            </span>
          </span>
          <span className="ml-auto flex items-center gap-1.5">
            <span className="text-muted-foreground">Saldo</span>
            <span
              className={`font-semibold tabular ${
                summary.balance >= 0 ? "text-income" : "text-expense"
              }`}
            >
              {formatCurrency(summary.balance)}
            </span>
          </span>
        </div>
      </div>

      <TransactionsList
        transactions={transactions}
        emptyTitle={
          query || (category && category !== "all")
            ? "Nenhuma transação corresponde aos filtros"
            : "Nenhuma transação no período"
        }
        emptyHint={
          query || (category && category !== "all")
            ? "Tente ajustar a busca, a categoria ou o período."
            : "Adicione uma receita ou despesa para começar."
        }
      />

      <NewTransactionButton variant="fab" />
    </div>
  );
}
