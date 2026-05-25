import Link from "next/link";
import {
  ArrowRight,
  PieChart,
  LayoutDashboard,
  ListChecks,
  Filter,
  FileDown,
  ShieldCheck,
  Smartphone,
  Tags,
  Sparkles,
  TrendingUp,
  TrendingDown,
  Wallet,
} from "lucide-react";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";

const FEATURES = [
  {
    icon: LayoutDashboard,
    title: "Dashboard consolidado",
    desc: "Receitas, despesas e saldo do mês em três cards que você lê num piscar de olhos.",
  },
  {
    icon: PieChart,
    title: "Gráfico por categoria",
    desc: "Um gráfico de pizza mostra exatamente para onde o seu dinheiro está indo.",
  },
  {
    icon: ListChecks,
    title: "Receitas & despesas",
    desc: "Cadastre, edite e exclua transações com descrição, valor, data, tipo e categoria.",
  },
  {
    icon: Tags,
    title: "Categorias prontas",
    desc: "Alimentação, Transporte, Moradia, Lazer, Saúde, Educação, Salário e mais.",
  },
  {
    icon: Filter,
    title: "Filtros e busca",
    desc: "Filtre por mês, ano e categoria — e encontre qualquer lançamento pela descrição.",
  },
  {
    icon: FileDown,
    title: "Exportar em CSV",
    desc: "Baixe as transações filtradas em um clique e leve para onde precisar.",
  },
  {
    icon: Smartphone,
    title: "Feito para o celular",
    desc: "Layout mobile-first que se adapta com elegância do telefone ao desktop.",
  },
  {
    icon: ShieldCheck,
    title: "Seus dados, só seus",
    desc: "Autenticação e Row Level Security no Supabase: cada conta vê apenas o que é dela.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Crie sua conta",
    desc: "Cadastro em segundos com e-mail e senha. Sem cartão, sem burocracia.",
  },
  {
    n: "02",
    title: "Registre seus lançamentos",
    desc: "Adicione receitas e despesas e categorize cada uma delas.",
  },
  {
    n: "03",
    title: "Acompanhe e decida",
    desc: "Veja o resumo do mês, o gráfico por categoria e ajuste a rota.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* ---------------------------------------------------------- Nav */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a href="#recursos" className="transition-colors hover:text-foreground">
              Recursos
            </a>
            <a href="#como-funciona" className="transition-colors hover:text-foreground">
              Como funciona
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link href="/login">Entrar</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/cadastro">
                Criar conta
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* ------------------------------------------------------- Hero */}
        <section className="relative overflow-hidden">
          <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
          <div
            className="pointer-events-none absolute -top-32 left-1/2 -z-0 h-[28rem] w-[44rem] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, color-mix(in oklch, var(--primary) 35%, transparent), transparent)",
            }}
          />

          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pt-16 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:pt-24">
            <div className="animate-rise">
              <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
                <Sparkles className="size-3.5 text-primary" />
                Controle financeiro sem planilha
              </span>
              <h1 className="mt-5 font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                Saiba para onde seu{" "}
                <span className="text-primary">dinheiro</span> está indo.
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                O Saldo reúne suas receitas e despesas em um só lugar e transforma
                tudo em um resumo mensal claro e visual. Simples, bonito e seguro.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/cadastro">
                    Começar de graça
                    <ArrowRight />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="#recursos">Ver recursos</Link>
                </Button>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                Sem cartão de crédito · Seus dados protegidos por padrão
              </p>
            </div>

            {/* CSS dashboard mockup — the memorable visual */}
            <HeroMockup />
          </div>
        </section>

        {/* --------------------------------------------------- Features */}
        <section id="recursos" className="border-t border-border/60 bg-card/40">
          <div className="mx-auto w-full max-w-6xl px-5 py-20">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Tudo que você precisa para se organizar
              </h2>
              <p className="mt-3 text-muted-foreground">
                Recursos pensados para o dia a dia de quem quer entender e melhorar
                a própria vida financeira.
              </p>
            </div>

            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="group bg-card p-6 transition-colors hover:bg-accent/40"
                >
                  <div className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary transition-transform group-hover:scale-105">
                    <f.icon className="size-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold">
                    {f.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ----------------------------------------------- How it works */}
        <section id="como-funciona" className="mx-auto w-full max-w-6xl px-5 py-20">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Do zero ao controle em 3 passos
            </h2>
            <p className="mt-3 text-muted-foreground">
              Você leva poucos minutos para começar a enxergar suas finanças com
              clareza.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div
                key={s.n}
                className="relative rounded-2xl border border-border bg-card p-6"
              >
                <span className="font-display text-5xl font-extrabold text-primary/15">
                  {s.n}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ----------------------------------------------------- CTA */}
        <section className="mx-auto w-full max-w-6xl px-5 pb-24">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-primary px-8 py-14 text-center text-primary-foreground sm:px-16">
            <div className="bg-dotted pointer-events-none absolute inset-0 opacity-30" />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                Comece a controlar suas finanças hoje
              </h2>
              <p className="mx-auto mt-3 max-w-md text-primary-foreground/80">
                Crie sua conta gratuita e tenha o resumo do seu mês na palma da mão.
              </p>
              <Button
                asChild
                size="lg"
                className="mt-8 bg-background text-foreground hover:bg-background/90"
              >
                <Link href="/cadastro">
                  Criar minha conta
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* --------------------------------------------------------- Footer */}
      <footer className="border-t border-border/60">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row">
          <Logo />
          <p>© {new Date().getFullYear()} Saldo · Finanças Pessoais.</p>
          <div className="flex items-center gap-5">
            <Link href="/login" className="transition-colors hover:text-foreground">
              Entrar
            </Link>
            <Link href="/cadastro" className="transition-colors hover:text-foreground">
              Criar conta
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Decorative dashboard preview built entirely in CSS — no images.    */
/* ------------------------------------------------------------------ */
function HeroMockup() {
  return (
    <div className="animate-rise [animation-delay:120ms]">
      <div className="relative rounded-2xl border border-border bg-card p-4 shadow-xl shadow-black/5 sm:p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Resumo de</p>
            <p className="font-display text-sm font-semibold">Maio de 2026</p>
          </div>
          <Logo showWordmark={false} />
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-3 gap-3">
          <MiniCard
            label="Receitas"
            value="R$ 7.450"
            icon={<TrendingUp className="size-4 text-income" />}
            valueClass="text-income"
          />
          <MiniCard
            label="Despesas"
            value="R$ 4.180"
            icon={<TrendingDown className="size-4 text-expense" />}
            valueClass="text-expense"
          />
          <MiniCard
            label="Saldo"
            value="R$ 3.270"
            icon={<Wallet className="size-4 text-primary" />}
            valueClass="text-foreground"
          />
        </div>

        {/* Chart + legend */}
        <div className="mt-3 flex items-center gap-5 rounded-xl border border-border/70 bg-background/60 p-4">
          <div
            className="size-28 shrink-0 rounded-full"
            style={{
              background:
                "conic-gradient(#ef6c4d 0 32%, #3b82f6 32% 55%, #f59e0b 55% 72%, #8b5cf6 72% 86%, #64748b 86% 100%)",
            }}
          >
            <div className="grid size-full place-items-center">
              <div className="grid size-16 place-items-center rounded-full bg-card">
                <span className="font-display text-xs font-semibold tabular">
                  R$ 4,2k
                </span>
              </div>
            </div>
          </div>
          <ul className="flex-1 space-y-2 text-xs">
            <LegendRow color="#ef6c4d" label="Alimentação" value="32%" />
            <LegendRow color="#3b82f6" label="Transporte" value="23%" />
            <LegendRow color="#f59e0b" label="Moradia" value="17%" />
            <LegendRow color="#8b5cf6" label="Lazer" value="14%" />
            <LegendRow color="#64748b" label="Outros" value="14%" />
          </ul>
        </div>
      </div>
    </div>
  );
}

function MiniCard({
  label,
  value,
  icon,
  valueClass,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  valueClass?: string;
}) {
  return (
    <div className="rounded-xl border border-border/70 bg-background/60 p-3">
      <div className="flex items-center justify-between">
        <span className="text-[0.7rem] text-muted-foreground">{label}</span>
        {icon}
      </div>
      <p className={`mt-1 font-display text-sm font-bold tabular ${valueClass}`}>
        {value}
      </p>
    </div>
  );
}

function LegendRow({
  color,
  label,
  value,
}: {
  color: string;
  label: string;
  value: string;
}) {
  return (
    <li className="flex items-center gap-2">
      <span
        className="size-2.5 shrink-0 rounded-full"
        style={{ backgroundColor: color }}
      />
      <span className="text-muted-foreground">{label}</span>
      <span className="ml-auto font-medium tabular">{value}</span>
    </li>
  );
}
