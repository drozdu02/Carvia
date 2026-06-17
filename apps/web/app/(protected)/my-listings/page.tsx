import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LOGIN_WITH_EXPIRED_SESSION } from "@/lib/session";
import { MyListingRow } from "@/components/account/my-listing-row";
import { buttonVariants } from "@carvia/ui/button";
import { getMyListings } from "@/lib/listing.server";
import { getCurrentUser } from "@/lib/user.server";

export const metadata: Metadata = {
  title: "Moje ogłoszenia - Carvia",
  description: "Przeglądaj i zarządzaj swoimi ogłoszeniami",
};

const MyListingsPage = async () => {
  const user = await getCurrentUser();

  if (!user) {
    redirect(LOGIN_WITH_EXPIRED_SESSION);
  }

  const listings = await getMyListings();

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="text-left">
          <h1 className="text-2xl font-bold tracking-tight">Moje ogłoszenia</h1>
          <p className="mt-1 text-muted-foreground">
            {listings.length > 0
              ? `Masz ${listings.length} ogłoszeń`
              : "Nie masz jeszcze żadnych ogłoszeń"}
          </p>
        </div>
        <Link href="/create" className={buttonVariants()}>
          Dodaj ogłoszenie
        </Link>
      </div>

      {listings.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-left">
          <p className="text-muted-foreground">
            Wystaw pierwsze ogłoszenie, aby pojawiło się tutaj i na liście
            ofert.
          </p>
          <Link
            href="/create"
            className={buttonVariants({ className: "mt-4" })}
          >
            Dodaj ogłoszenie
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {listings.map((listing) => (
            <MyListingRow key={listing.id} listing={listing} />
          ))}
        </div>
      )}
    </main>
  );
};

export default MyListingsPage;
