import { createClient } from "@/lib/supabase/server";
import type { Transaction, TransactionType } from "@/lib/types";
import { CATEGORIES, type CategorySlug } from "@/lib/categories";

export interface Period {
  year: number;
  /** 1–12, or null for the whole year */
  month: number | null;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export type SearchParams = { [key: string]: string | string[] | undefined };

/** Normalize a search param that may arrive as an array to its first value. */
export function firstParam(
  value: string | string[] | undefined,
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/** Read month/year search params into a Period, defaulting to the current month. */
export function parsePeriod(params: SearchParams): Period {
  const now = new Date();
  const year = Number(firstParam(params.year)) || now.getFullYear();
  const rawMonth = firstParam(params.month) ?? String(now.getMonth() + 1);
  const month =
    rawMonth === "all"
      ? null
      : Math.min(12, Math.max(1, Number(rawMonth) || now.getMonth() + 1));
  return { year, month };
}

/** Inclusive [start, end] ISO date range for a period. */
export function periodRange(period: Period): { start: string; end: string } {
  const { year, month } = period;
  if (month === null) {
    return { start: `${year}-01-01`, end: `${year}-12-31` };
  }
  const lastDay = new Date(year, month, 0).getDate();
  return {
    start: `${year}-${pad(month)}-01`,
    end: `${year}-${pad(month)}-${pad(lastDay)}`,
  };
}

/** Fetch the signed-in user's transactions for a period (RLS-scoped). */
export async function getTransactions(period: Period): Promise<Transaction[]> {
  const supabase = await createClient();
  const { start, end } = periodRange(period);

  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .gte("date", start)
    .lte("date", end)
    .order("date", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[getTransactions]", error.message);
    return [];
  }
  return (data ?? []) as Transaction[];
}

export interface Summary {
  income: number;
  expense: number;
  balance: number;
  count: number;
}

export function summarize(transactions: Transaction[]): Summary {
  let income = 0;
  let expense = 0;
  for (const t of transactions) {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  }
  return {
    income,
    expense,
    balance: income - expense,
    count: transactions.length,
  };
}

export interface CategoryDatum {
  slug: CategorySlug;
  label: string;
  color: string;
  value: number;
}

/** Sum a given type's transactions by category, sorted desc, only > 0. */
export function byCategory(
  transactions: Transaction[],
  type: TransactionType = "expense",
): CategoryDatum[] {
  const totals = new Map<string, number>();
  for (const t of transactions) {
    if (t.type !== type) continue;
    totals.set(t.category, (totals.get(t.category) ?? 0) + t.amount);
  }

  return CATEGORIES.map((c) => ({
    slug: c.slug,
    label: c.label,
    color: c.color,
    value: totals.get(c.slug) ?? 0,
  }))
    .filter((d) => d.value > 0)
    .sort((a, b) => b.value - a.value);
}
