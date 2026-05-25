"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";

import { categoryLabel } from "@/lib/categories";
import { formatDateShort } from "@/lib/format";
import { TYPE_LABELS, type Transaction } from "@/lib/types";
import { Button } from "@/components/ui/button";

function csvEscape(value: string): string {
  if (/[";\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

/** "1234,56" with negative sign for expenses (pt-BR decimal). */
function csvAmount(t: Transaction): string {
  const signed = t.type === "expense" ? -t.amount : t.amount;
  return signed.toFixed(2).replace(".", ",");
}

export function ExportCsvButton({
  transactions,
  filename = "transacoes",
}: {
  transactions: Transaction[];
  filename?: string;
}) {
  function handleExport() {
    if (transactions.length === 0) {
      toast.info("Não há transações para exportar.");
      return;
    }

    const header = ["Data", "Descrição", "Tipo", "Categoria", "Valor"];
    const lines = transactions.map((t) =>
      [
        formatDateShort(t.date),
        csvEscape(t.description),
        TYPE_LABELS[t.type],
        categoryLabel(t.category),
        csvAmount(t),
      ].join(";"),
    );

    // BOM so Excel reads UTF-8 accents correctly.
    const csv = "﻿" + [header.join(";"), ...lines].join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${filename}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success(`${transactions.length} transações exportadas.`);
  }

  return (
    <Button variant="outline" size="sm" onClick={handleExport}>
      <Download />
      Exportar CSV
    </Button>
  );
}
