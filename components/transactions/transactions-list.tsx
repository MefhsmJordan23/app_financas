import { Receipt } from "lucide-react";

import { cn } from "@/lib/utils";
import { getCategory } from "@/lib/categories";
import { formatCurrency, formatDateShort } from "@/lib/format";
import type { Transaction } from "@/lib/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TransactionRowActions } from "@/components/transactions/transaction-row-actions";

export function TransactionsList({
  transactions,
  emptyTitle = "Nenhuma transação encontrada",
  emptyHint = "Adicione sua primeira receita ou despesa para começar.",
}: {
  transactions: Transaction[];
  emptyTitle?: string;
  emptyHint?: string;
}) {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-14 text-center">
        <span className="grid size-12 place-items-center rounded-full bg-muted">
          <Receipt className="size-6 text-muted-foreground" />
        </span>
        <p className="mt-4 text-sm font-medium">{emptyTitle}</p>
        <p className="mt-1 max-w-xs text-xs text-muted-foreground">
          {emptyHint}
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Mobile: stacked cards */}
      <ul className="space-y-2 sm:hidden">
        {transactions.map((t) => (
          <MobileRow key={t.id} transaction={t} />
        ))}
      </ul>

      {/* Desktop: table */}
      <div className="hidden overflow-hidden rounded-xl border border-border sm:block">
        <Table>
          <TableHeader className="bg-muted/40">
            <TableRow className="hover:bg-transparent">
              <TableHead>Descrição</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Data</TableHead>
              <TableHead className="text-right">Valor</TableHead>
              <TableHead className="w-10" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((t) => (
              <DesktopRow key={t.id} transaction={t} />
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}

function CategoryIcon({ slug }: { slug: string }) {
  const category = getCategory(slug);
  const Icon = category.icon;
  return (
    <span
      className="grid size-9 shrink-0 place-items-center rounded-lg"
      style={{
        backgroundColor: `color-mix(in oklch, ${category.color} 15%, transparent)`,
        color: category.color,
      }}
    >
      <Icon className="size-[1.1rem]" />
    </span>
  );
}

function Amount({ transaction }: { transaction: Transaction }) {
  const isIncome = transaction.type === "income";
  return (
    <span
      className={cn(
        "font-medium tabular whitespace-nowrap",
        isIncome ? "text-income" : "text-expense",
      )}
    >
      {isIncome ? "+" : "−"} {formatCurrency(transaction.amount)}
    </span>
  );
}

function MobileRow({ transaction }: { transaction: Transaction }) {
  const category = getCategory(transaction.category);
  return (
    <li className="flex items-center gap-3 rounded-xl border border-border bg-card p-3">
      <CategoryIcon slug={transaction.category} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{transaction.description}</p>
        <p className="text-xs text-muted-foreground">
          {category.label} · {formatDateShort(transaction.date)}
        </p>
      </div>
      <Amount transaction={transaction} />
      <TransactionRowActions transaction={transaction} />
    </li>
  );
}

function DesktopRow({ transaction }: { transaction: Transaction }) {
  const category = getCategory(transaction.category);
  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-3">
          <CategoryIcon slug={transaction.category} />
          <span className="font-medium">{transaction.description}</span>
        </div>
      </TableCell>
      <TableCell className="text-muted-foreground">{category.label}</TableCell>
      <TableCell className="text-muted-foreground tabular">
        {formatDateShort(transaction.date)}
      </TableCell>
      <TableCell className="text-right">
        <Amount transaction={transaction} />
      </TableCell>
      <TableCell>
        <TransactionRowActions transaction={transaction} />
      </TableCell>
    </TableRow>
  );
}
