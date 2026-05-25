import type { CategorySlug } from "@/lib/categories";

export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  user_id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: CategorySlug;
  date: string; // YYYY-MM-DD
  created_at: string;
}

export interface TransactionInput {
  description: string;
  amount: number;
  type: TransactionType;
  category: CategorySlug;
  date: string;
}

export const TYPE_LABELS: Record<TransactionType, string> = {
  income: "Receita",
  expense: "Despesa",
};
