"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { TransactionFormDialog } from "@/components/transactions/transaction-form-dialog";

export function NewTransactionButton({
  variant = "button",
  className,
}: {
  variant?: "button" | "fab";
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {variant === "fab" ? (
        <button
          onClick={() => setOpen(true)}
          aria-label="Nova transação"
          className={cn(
            "fixed right-5 bottom-20 z-30 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform active:scale-95 md:hidden",
            className,
          )}
        >
          <Plus className="size-6" />
        </button>
      ) : (
        <Button onClick={() => setOpen(true)} className={className}>
          <Plus />
          Nova transação
        </Button>
      )}

      <TransactionFormDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
