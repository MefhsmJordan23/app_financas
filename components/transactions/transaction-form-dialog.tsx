"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, TrendingDown, TrendingUp } from "lucide-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { CATEGORIES, type CategorySlug } from "@/lib/categories";
import { todayISO } from "@/lib/format";
import type { Transaction, TransactionType } from "@/lib/types";
import {
  createTransaction,
  updateTransaction,
} from "@/lib/actions/transactions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/** Parse a pt-BR / generic money string ("1.234,56", "1234.56") to a number. */
function parseAmount(raw: string): number {
  const cleaned = raw.replace(/[^\d.,-]/g, "").trim();
  if (!cleaned) return NaN;
  const hasComma = cleaned.includes(",");
  const normalized = hasComma
    ? cleaned.replace(/\./g, "").replace(",", ".")
    : cleaned;
  return Number.parseFloat(normalized);
}

export function TransactionFormDialog({
  open,
  onOpenChange,
  transaction,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  transaction?: Transaction;
}) {
  const isEdit = Boolean(transaction);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Editar transação" : "Nova transação"}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Atualize os dados do lançamento."
              : "Registre uma receita ou despesa."}
          </DialogDescription>
        </DialogHeader>

        {/* The content unmounts when the dialog closes, so the form always
            mounts fresh with the right initial values — no effect needed. */}
        <TransactionForm
          transaction={transaction}
          onClose={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}

function TransactionForm({
  transaction,
  onClose,
}: {
  transaction?: Transaction;
  onClose: () => void;
}) {
  const router = useRouter();
  const isEdit = Boolean(transaction);

  const [type, setType] = useState<TransactionType>(
    transaction?.type ?? "expense",
  );
  const [description, setDescription] = useState(
    transaction?.description ?? "",
  );
  const [amount, setAmount] = useState(
    transaction
      ? transaction.amount.toLocaleString("pt-BR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
      : "",
  );
  const [category, setCategory] = useState<CategorySlug>(
    transaction?.category ?? "outros",
  );
  const [date, setDate] = useState(transaction?.date ?? todayISO());
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = parseAmount(amount);

    if (!Number.isFinite(parsed) || parsed <= 0) {
      toast.error("Informe um valor maior que zero.");
      return;
    }

    setSubmitting(true);
    const input = { description, amount: parsed, type, category, date };

    const result = isEdit
      ? await updateTransaction(transaction!.id, input)
      : await createTransaction(input);

    setSubmitting(false);

    if (!result.ok) {
      toast.error(result.error ?? "Algo deu errado.");
      return;
    }

    toast.success(isEdit ? "Transação atualizada." : "Transação adicionada.");
    onClose();
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Type toggle */}
      <div className="grid grid-cols-2 gap-2">
        <TypeButton
          active={type === "expense"}
          tone="expense"
          icon={<TrendingDown className="size-4" />}
          label="Despesa"
          onClick={() => setType("expense")}
        />
        <TypeButton
          active={type === "income"}
          tone="income"
          icon={<TrendingUp className="size-4" />}
          label="Receita"
          onClick={() => setType("income")}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descrição</Label>
        <Input
          id="description"
          placeholder="Ex.: Supermercado, Salário, Uber..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={120}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="amount">Valor</Label>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
              R$
            </span>
            <Input
              id="amount"
              inputMode="decimal"
              placeholder="0,00"
              className="pl-9 tabular"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="date">Data</Label>
          <Input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">Categoria</Label>
        <Select
          value={category}
          onValueChange={(v) => setCategory(v as CategorySlug)}
        >
          <SelectTrigger id="category" className="w-full">
            <SelectValue placeholder="Selecione uma categoria" />
          </SelectTrigger>
          <SelectContent>
            {CATEGORIES.map((c) => (
              <SelectItem key={c.slug} value={c.slug}>
                <c.icon className="size-4" style={{ color: c.color }} />
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <DialogFooter className="pt-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting && <Loader2 className="animate-spin" />}
          {isEdit ? "Salvar alterações" : "Adicionar"}
        </Button>
      </DialogFooter>
    </form>
  );
}

function TypeButton({
  active,
  tone,
  icon,
  label,
  onClick,
}: {
  active: boolean;
  tone: "income" | "expense";
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-all",
        active
          ? tone === "income"
            ? "border-income bg-income/10 text-income"
            : "border-expense bg-expense/10 text-expense"
          : "border-border text-muted-foreground hover:bg-accent",
      )}
    >
      {icon}
      {label}
    </button>
  );
}
