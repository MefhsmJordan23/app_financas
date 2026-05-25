const BRL = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const BRL_NO_SYMBOL = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** R$ 1.234,56 */
export function formatCurrency(value: number): string {
  return BRL.format(value);
}

/** 1.234,56 (without the R$ symbol) */
export function formatAmount(value: number): string {
  return BRL_NO_SYMBOL.format(value);
}

/** Signed currency for ledger rows: +R$ 100,00 / −R$ 100,00 */
export function formatSigned(value: number, type: "income" | "expense"): string {
  const sign = type === "income" ? "+" : "−";
  return `${sign} ${formatCurrency(Math.abs(value))}`;
}

/** "25 de mai. de 2026" */
export function formatDate(date: string | Date): string {
  const d = typeof date === "string" ? parseISODate(date) : date;
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(d);
}

/** "25/05/2026" — compact form for dense tables */
export function formatDateShort(date: string | Date): string {
  const d = typeof date === "string" ? parseISODate(date) : date;
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(d);
}

/** "Maio de 2026" — month/year label */
export function formatMonthYear(year: number, month: number): string {
  const d = new Date(year, month - 1, 1);
  const label = new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
  }).format(d);
  return label.charAt(0).toUpperCase() + label.slice(1);
}

/**
 * Parse a YYYY-MM-DD string as a LOCAL date (not UTC), avoiding the
 * off-by-one-day drift that `new Date("2026-05-25")` causes in negative
 * UTC offsets such as BRT.
 */
export function parseISODate(value: string): Date {
  const [y, m, d] = value.split("T")[0].split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

/** Today's date as YYYY-MM-DD in the user's local timezone */
export function todayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
