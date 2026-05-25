"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const MONTHS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export function PeriodPicker({ allowAllMonths = true }: { allowAllMonths?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const now = new Date();
  const currentYear = now.getFullYear();

  const monthParam = searchParams.get("month") ?? String(now.getMonth() + 1);
  const yearParam = searchParams.get("year") ?? String(currentYear);

  const years = Array.from({ length: 7 }, (_, i) => currentYear - 5 + i);

  function update(key: "month" | "year", value: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex items-center gap-2">
      <Select value={monthParam} onValueChange={(v) => update("month", v)}>
        <SelectTrigger size="sm" className="min-w-[8.5rem]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {allowAllMonths && <SelectItem value="all">Ano inteiro</SelectItem>}
          {MONTHS.map((m, i) => (
            <SelectItem key={m} value={String(i + 1)}>
              {m}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={yearParam} onValueChange={(v) => update("year", v)}>
        <SelectTrigger size="sm" className="min-w-[5.5rem]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {years.map((y) => (
            <SelectItem key={y} value={String(y)}>
              {y}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
