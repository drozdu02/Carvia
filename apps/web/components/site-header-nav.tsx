"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { buttonVariants } from "@carvia/ui/button";
import { cn } from "@/lib/utils";
import { logout } from "@/lib/auth";
import { UserProfile } from "@/lib/user.types";

const navLinkClass = (active: boolean) =>
  cn(
    "rounded-md px-3 py-2 text-sm font-medium transition-colors",
    active
      ? "bg-muted text-foreground"
      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
  );

interface SiteHeaderNavProps {
  user: UserProfile | null;
}

export const SiteHeaderNav = ({ user }: SiteHeaderNavProps) => {
  const pathname = usePathname();
  const router = useRouter();

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/register"
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          Załóż konto
        </Link>
        <Link href="/login" className={buttonVariants({ size: "sm" })}>
          Zaloguj się
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <Link
        href="/create"
        className={buttonVariants({ size: "sm", className: "gap-1.5" })}
      >
        <Plus className="h-4 w-4" />
        Dodaj ogłoszenie
      </Link>

      <span className="hidden h-5 w-px bg-border sm:block" aria-hidden />

      <nav className="flex items-center gap-1">
        <Link
          href="/my-listings"
          className={navLinkClass(pathname === "/my-listings")}
        >
          Moje ogłoszenia
        </Link>
        <Link
          href="/my-profile"
          className={navLinkClass(pathname === "/my-profile")}
        >
          Moje konto
        </Link>
        <button
          type="button"
          className={cn(navLinkClass(false), "hidden sm:inline")}
          onClick={async () => {
            await logout();
            router.push("/login");
            router.refresh();
          }}
        >
          Wyloguj
        </button>
      </nav>
    </div>
  );
};
