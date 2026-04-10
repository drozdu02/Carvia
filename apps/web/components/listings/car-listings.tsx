"use client";

import { useState } from "react";
import { ListingsHeader } from "@/components/listings/car-listings-header";
import { CarListingsRow } from "@/components/listings/car-listings-row";
import { CarListingsCard } from "@/components/listings/car-listings-card";
import { Listing } from "@/app/[slug]/page";

interface CarListing {
  listings: Listing[];
}

export const CarListings = ({ listings }: CarListing) => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");

  return (
    <div className="flex-1">
      <ListingsHeader
        totalResults={listings.length}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      <div className="mt-6">
        {viewMode === "grid" ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {listings.map((listing) => (
              <CarListingsCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {listings.map((listing) => (
              <CarListingsRow key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>

      {/*<div className="mt-8 flex justify-center gap-2">*/}
      {/*  <Button variant="outline" disabled>*/}
      {/*    Poprzednia*/}
      {/*  </Button>*/}
      {/*  <Button*/}
      {/*    variant="outline"*/}
      {/*    className="bg-primary text-primary-foreground"*/}
      {/*  >*/}
      {/*    1*/}
      {/*  </Button>*/}
      {/*  <Button variant="outline">2</Button>*/}
      {/*  <Button variant="outline">3</Button>*/}
      {/*  <Button variant="outline">...</Button>*/}
      {/*  <Button variant="outline">42</Button>*/}
      {/*  <Button variant="outline">Następna</Button>*/}
      {/*</div>*/}
    </div>
  );
};