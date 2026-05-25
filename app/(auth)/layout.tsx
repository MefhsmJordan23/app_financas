import Link from "next/link";
import { ArrowLeft, PieChart, ShieldCheck, Sparkles } from "lucide-react";

import { Logo } from "@/components/logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel — hidden on mobile */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-primary p-12 text-primary-foreground lg:flex">
        <div className="bg-dotted pointer-events-none absolute inset-0 opacity-25" />
        <div className="relative">
          <Link href="/" className="inline-flex">
            <Logo className="[&_span:last-child]:text-primary-foreground [&>span:first-child]:bg-primary-foreground [&>span:first-child]:text-primary" />
          </Link>
        </div>

        <div className="relative max-w-md">
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-balance">
            Suas finanças, claras como deveriam ser.
          </h2>
          <ul className="mt-8 space-y-4 text-sm text-primary-foreground/90">
            <li className="flex items-center gap-3">
              <PieChart className="size-5 shrink-0" />
              Resumo mensal e gráfico por categoria
            </li>
            <li className="flex items-center gap-3">
              <Sparkles className="size-5 shrink-0" />
              Cadastro de receitas e despesas em segundos
            </li>
            <li className="flex items-center gap-3">
              <ShieldCheck className="size-5 shrink-0" />
              Dados protegidos — cada conta vê só o que é dela
            </li>
          </ul>
        </div>

        <p className="relative text-xs text-primary-foreground/70">
          © {new Date().getFullYear()} Saldo · Finanças Pessoais
        </p>
      </aside>

      {/* Form panel */}
      <main className="relative flex flex-col items-center justify-center px-5 py-12">
        <Link
          href="/"
          className="absolute top-6 left-5 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Início
        </Link>

        <div className="w-full max-w-sm">
          <div className="mb-8 flex justify-center lg:hidden">
            <Logo />
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
