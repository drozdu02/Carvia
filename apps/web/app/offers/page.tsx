import { env } from "@/env";
import { Listing } from "@/app/[slug]/page";
import { ListingsFilters } from "@/components/listings/car-listings-filters";
import { CarListings } from "@/components/listings/car-listings";

const getListings = async () => {
  const res = await fetch(`${env.NEXT_PUBLIC_API_URL}/listing`);

  const data = await res.json();

  return data as Listing[];
};

const OffersPage = async () => {
  const listing = await getListings();

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex gap-8">
        <aside className="hidden w-72 shrink-0 lg:block">
          <div className="sticky top-24 rounded-lg border bg-background p-6">
            <ListingsFilters />
          </div>
        </aside>

        <CarListings listings={listing} />
      </div>
    </main>
  );
};

export default OffersPage;