import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

import {
  getTransactions,
  summarize,
  byCategory,
  parsePeriod,
  type SearchParams,
} from "@/lib/transactions";
import { formatMonthYear } from "@/lib/format";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PeriodPicker } from "@/components/period-picker";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { CategoryChart } from "@/components/dashboard/category-chart";
import { TransactionsList } from "@/components/transactions/transactions-list";
import { NewTransactionButton } from "@/components/transactions/new-transaction-button";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const period = parsePeriod(params);

  const transactions = await getTransactions(period);
  const summary = summarize(transactions);
  const expensesByCategory = byCategory(transactions, "expense");

  const periodLabel =
    period.month === null
      ? `Ano de ${period.year}`
      : formatMonthYear(period.year, period.month);

  const recent = transactions.slice(0, 6);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">
            Dashboard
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

      <SummaryCards summary={summary} />

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-display">Despesas por categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <CategoryChart data={expensesByCategory} total={summary.expense} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="font-display">Últimos lançamentos</CardTitle>
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="text-muted-foreground"
            >
              <Link href="/transacoes">
                Ver todas
                <ArrowRight />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <TransactionsList
              transactions={recent}
              emptyTitle="Nada por aqui ainda"
              emptyHint="Suas transações do período aparecerão aqui."
            />
          </CardContent>
        </Card>
      </div>

      <NewTransactionButton variant="fab" />
    </div>
  );
}
