import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Saldo — Finanças pessoais simples e visuais",
    template: "%s · Saldo",
  },
  description:
    "Registre receitas e despesas, acompanhe um dashboard com resumo mensal e entenda para onde seu dinheiro vai. Simples, visual e seguro.",
  applicationName: "Saldo",
  authors: [{ name: "Saldo" }],
  keywords: [
    "finanças pessoais",
    "controle financeiro",
    "orçamento",
    "receitas",
    "despesas",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${bricolage.variable} ${manrope.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
