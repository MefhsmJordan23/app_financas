import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

/** Brand mark — an ascending stack of bars inside a rounded square (growth). */
export function Logo({ className, showWordmark = true }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="relative grid size-8 shrink-0 place-items-center rounded-[0.6rem] bg-primary text-primary-foreground shadow-sm">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-[1.1rem]"
          aria-hidden="true"
        >
          <path
            d="M5 15.5v2M12 10v7.5M19 5.5v12"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {showWordmark && (
        <span className="font-display text-xl font-bold tracking-tight">
          Saldo
        </span>
      )}
    </span>
  );
}
