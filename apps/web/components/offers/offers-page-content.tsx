import { Suspense } from "react";
import { Listing } from "@/lib/listing";
import { ListingsFilters } from "@/components/listings/car-listings-filters";
import { CarListings } from "@/components/listings/car-listings";

interface OffersPageContentProps {
  listings: Listing[];
}

export const OffersPageContent = ({ listings }: OffersPageContentProps) => {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex items-stretch gap-8">
        <aside className="hidden w-72 shrink-0 lg:block">
          <div className="sticky top-20 flex h-[calc(100vh-5rem)] flex-col rounded-xl border bg-card p-4">
            <Suspense
              fallback={
                <div className="space-y-3 animate-pulse">
                  <div className="h-6 rounded bg-muted" />
                  <div className="h-9 rounded bg-muted" />
                  <div className="flex-1 rounded bg-muted" />
                </div>
              }
            >
              <ListingsFilters />
            </Suspense>
          </div>
        </aside>

        <CarListings listings={listings} />
      </div>
    </main>
  );
};
