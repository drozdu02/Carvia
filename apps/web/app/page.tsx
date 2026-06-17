import { getListings } from "@/lib/listing";
import { parseListingFilters } from "@/lib/listing-filters";
import { OffersPageContent } from "@/components/offers/offers-page-content";

interface HomePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const HomePage = async ({ searchParams }: HomePageProps) => {
  const params = await searchParams;
  const filters = parseListingFilters(params);
  const listings = await getListings(filters);

  return <OffersPageContent listings={listings} />;
};

export default HomePage;
