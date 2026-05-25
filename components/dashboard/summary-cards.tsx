import { TrendingUp, TrendingDown, Wallet, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/format";
import type { Summary } from "@/lib/transactions";
import { Card } from "@/components/ui/card";

export function SummaryCards({ summary }: { summary: Summary }) {
  const balancePositive = summary.balance >= 0;

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <SummaryCard
        label="Receitas"
        value={summary.income}
        icon={TrendingUp}
        accent="income"
      />
      <SummaryCard
        label="Despesas"
        value={summary.expense}
        icon={TrendingDown}
        accent="expense"
      />
      <SummaryCard
        label="Saldo"
        value={summary.balance}
        icon={Wallet}
        accent="balance"
        valueClassName={balancePositive ? "text-income" : "text-expense"}
      />
    </div>
  );
}

function SummaryCard({
  label,
  value,
  icon: Icon,
  accent,
  valueClassName,
}: {
  label: string;
  value: number;
  icon: LucideIcon;
  accent: "income" | "expense" | "balance";
  valueClassName?: string;
}) {
  const accentClasses = {
    income: "bg-income/10 text-income",
    expense: "bg-expense/10 text-expense",
    balance: "bg-primary/10 text-primary",
  }[accent];

  const defaultValueClass = {
    income: "text-income",
    expense: "text-expense",
    balance: "text-foreground",
  }[accent];

  return (
    <Card className="gap-0 p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">
          {label}
        </span>
        <span
          className={cn(
            "grid size-9 place-items-center rounded-lg",
            accentClasses,
          )}
        >
          <Icon className="size-[1.15rem]" />
        </span>
      </div>
      <p
        className={cn(
          "mt-3 font-display text-2xl font-bold tracking-tight tabular sm:text-[1.7rem]",
          valueClassName ?? defaultValueClass,
        )}
      >
        {formatCurrency(value)}
      </p>
    </Card>
  );
}
