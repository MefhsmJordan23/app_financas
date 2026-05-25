"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { PieChart as PieIcon } from "lucide-react";

import { formatCurrency } from "@/lib/format";
import type { CategoryDatum } from "@/lib/transactions";

export function CategoryChart({
  data,
  total,
}: {
  data: CategoryDatum[];
  total: number;
}) {
  if (data.length === 0) {
    return (
      <div className="flex h-full min-h-[16rem] flex-col items-center justify-center rounded-xl border border-dashed border-border py-12 text-center">
        <PieIcon className="size-8 text-muted-foreground/50" />
        <p className="mt-3 text-sm font-medium">Sem despesas no período</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Adicione despesas para ver a distribuição por categoria.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
      <div className="relative h-44 w-44 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="label"
              innerRadius={56}
              outerRadius={84}
              paddingAngle={2}
              strokeWidth={0}
              startAngle={90}
              endAngle={-270}
            >
              {data.map((d) => (
                <Cell key={d.slug} fill={d.color} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip total={total} />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[0.7rem] text-muted-foreground">Total</span>
          <span className="font-display text-base font-bold tabular">
            {formatCurrency(total)}
          </span>
        </div>
      </div>

      <ul className="w-full flex-1 space-y-2.5">
        {data.map((d) => {
          const pct = total > 0 ? (d.value / total) * 100 : 0;
          return (
            <li key={d.slug} className="flex items-center gap-3 text-sm">
              <span
                className="size-3 shrink-0 rounded-full"
                style={{ backgroundColor: d.color }}
              />
              <span className="flex-1 truncate">{d.label}</span>
              <span className="text-xs text-muted-foreground tabular">
                {pct.toFixed(0)}%
              </span>
              <span className="w-24 text-right font-medium tabular">
                {formatCurrency(d.value)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

interface TooltipPayload {
  payload: CategoryDatum;
}

function ChartTooltip({
  active,
  payload,
  total,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
  total: number;
}) {
  if (!active || !payload?.length) return null;
  const datum = payload[0].payload;
  const pct = total > 0 ? (datum.value / total) * 100 : 0;

  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs shadow-md">
      <div className="flex items-center gap-2 font-medium">
        <span
          className="size-2.5 rounded-full"
          style={{ backgroundColor: datum.color }}
        />
        {datum.label}
      </div>
      <div className="mt-1 tabular text-muted-foreground">
        {formatCurrency(datum.value)} · {pct.toFixed(1)}%
      </div>
    </div>
  );
}
