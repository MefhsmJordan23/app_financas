import Link from "next/link";

import { Logo } from "@/components/logo";
import { UserMenu } from "@/components/shell/user-menu";

export function MobileHeader({ email }: { email: string }) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur-md md:hidden">
      <Link href="/dashboard">
        <Logo />
      </Link>
      <UserMenu email={email} variant="compact" align="end" />
    </header>
  );
}
