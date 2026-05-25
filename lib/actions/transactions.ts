"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import { CATEGORY_SLUGS } from "@/lib/categories";
import type { TransactionInput } from "@/lib/types";

export interface ActionResult {
  ok: boolean;
  error?: string;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function validate(input: TransactionInput): string | null {
  const description = input.description?.trim() ?? "";
  if (description.length < 1) return "Informe uma descrição.";
  if (description.length > 120)
    return "A descrição deve ter no máximo 120 caracteres.";

  if (!Number.isFinite(input.amount) || input.amount <= 0)
    return "Informe um valor maior que zero.";
  if (input.amount > 1_000_000_000)
    return "O valor informado é alto demais.";

  if (input.type !== "income" && input.type !== "expense")
    return "Tipo de transação inválido.";

  if (!CATEGORY_SLUGS.includes(input.category))
    return "Selecione uma categoria válida.";

  if (!ISO_DATE.test(input.date)) return "Informe uma data válida.";

  return null;
}

function normalize(input: TransactionInput) {
  return {
    description: input.description.trim(),
    amount: Math.round(input.amount * 100) / 100,
    type: input.type,
    category: input.category,
    date: input.date,
  };
}

function revalidate() {
  revalidatePath("/dashboard");
  revalidatePath("/transacoes");
}

export async function createTransaction(
  input: TransactionInput,
): Promise<ActionResult> {
  const validationError = validate(input);
  if (validationError) return { ok: false, error: validationError };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user)
    return { ok: false, error: "Sessão expirada. Entre novamente." };

  const { error } = await supabase
    .from("transactions")
    .insert({ user_id: user.id, ...normalize(input) });

  if (error) {
    console.error("[createTransaction]", error.message);
    return { ok: false, error: "Não foi possível salvar a transação." };
  }

  revalidate();
  return { ok: true };
}

export async function updateTransaction(
  id: string,
  input: TransactionInput,
): Promise<ActionResult> {
  if (!id) return { ok: false, error: "Transação não encontrada." };

  const validationError = validate(input);
  if (validationError) return { ok: false, error: validationError };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user)
    return { ok: false, error: "Sessão expirada. Entre novamente." };

  const { error } = await supabase
    .from("transactions")
    .update(normalize(input))
    .eq("id", id);

  if (error) {
    console.error("[updateTransaction]", error.message);
    return { ok: false, error: "Não foi possível atualizar a transação." };
  }

  revalidate();
  return { ok: true };
}

export async function deleteTransaction(id: string): Promise<ActionResult> {
  if (!id) return { ok: false, error: "Transação não encontrada." };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user)
    return { ok: false, error: "Sessão expirada. Entre novamente." };

  const { error } = await supabase.from("transactions").delete().eq("id", id);

  if (error) {
    console.error("[deleteTransaction]", error.message);
    return { ok: false, error: "Não foi possível excluir a transação." };
  }

  revalidate();
  return { ok: true };
}
