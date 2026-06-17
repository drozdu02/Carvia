import Link from "next/link";
import { Suspense } from "react";
import { SiteHeaderNav } from "@/components/site-header-nav";
import { getCurrentUser } from "@/lib/user.server";

export const SiteHeader = async () => {
  const user = await getCurrentUser();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto flex h-14 items-center justify-between gap-4 px-4">
        <Link
          href="/"
          className="shrink-0 text-lg font-semibold tracking-tight transition-opacity hover:opacity-80"
        >
          Carvia
        </Link>

        <Suspense fallback={<div className="h-8 w-48 animate-pulse rounded-md bg-muted" />}>
          <SiteHeaderNav user={user} />
        </Suspense>
      </div>
    </header>
  );
};
