import {
  Utensils,
  Car,
  Home,
  PartyPopper,
  HeartPulse,
  GraduationCap,
  Banknote,
  Briefcase,
  Tag,
  type LucideIcon,
} from "lucide-react";

export type CategorySlug =
  | "alimentacao"
  | "transporte"
  | "moradia"
  | "lazer"
  | "saude"
  | "educacao"
  | "salario"
  | "freelance"
  | "outros";

export interface Category {
  slug: CategorySlug;
  label: string;
  icon: LucideIcon;
  /** Solid color (hex) used by charts, badges and accents */
  color: string;
  /** The type this category most naturally belongs to (drives the form default) */
  defaultType: "income" | "expense";
}

export const CATEGORIES: Category[] = [
  { slug: "alimentacao", label: "Alimentação", icon: Utensils, color: "#ef6c4d", defaultType: "expense" },
  { slug: "transporte", label: "Transporte", icon: Car, color: "#3b82f6", defaultType: "expense" },
  { slug: "moradia", label: "Moradia", icon: Home, color: "#f59e0b", defaultType: "expense" },
  { slug: "lazer", label: "Lazer", icon: PartyPopper, color: "#8b5cf6", defaultType: "expense" },
  { slug: "saude", label: "Saúde", icon: HeartPulse, color: "#ec4899", defaultType: "expense" },
  { slug: "educacao", label: "Educação", icon: GraduationCap, color: "#06b6d4", defaultType: "expense" },
  { slug: "salario", label: "Salário", icon: Banknote, color: "#10b981", defaultType: "income" },
  { slug: "freelance", label: "Freelance", icon: Briefcase, color: "#14b8a6", defaultType: "income" },
  { slug: "outros", label: "Outros", icon: Tag, color: "#64748b", defaultType: "expense" },
];

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug);

const BY_SLUG = new Map(CATEGORIES.map((c) => [c.slug, c]));

export function getCategory(slug: string): Category {
  return BY_SLUG.get(slug as CategorySlug) ?? CATEGORIES[CATEGORIES.length - 1];
}

export function categoryLabel(slug: string): string {
  return getCategory(slug).label;
}

export function categoryColor(slug: string): string {
  return getCategory(slug).color;
}
