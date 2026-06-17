"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, Fuel, Gauge, Heart, MapPin, Settings2 } from "lucide-react";
import { Card } from "@carvia/ui/card";
import { Button, buttonVariants } from "@carvia/ui/button";
import { Listing } from "@/lib/listing";
import { formatFuelType, formatTransmission } from "@/lib/car-labels";
import CarPlaceholderLight from "@/assets/car-placeholder-light.png";
import { useFavorite } from "@/hooks/use-favorite";

interface CarListingRowProps {
  listing: Listing;
}

export const CarListingsRow = ({ listing }: CarListingRowProps) => {
  const { isFavorite, toggleFavorite } = useFavorite();

  const thumbnailUrl =
    listing.images && listing.images.length > 0
      ? `/api/images/${listing.images[0]?.filename}`
      : CarPlaceholderLight;

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg py-0">
      <div className="flex flex-col sm:flex-row">
        <div className="relative aspect-16/10 w-full sm:aspect-4/3 sm:w-64 md:w-80 overflow-hidden">
          <Link href={`/oferta/${listing.id}`}>
            <Image
              src={thumbnailUrl}
              alt={listing.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
          {/*<div className="absolute left-3 top-3 flex flex-wrap gap-2">*/}
          {/*  {listing.featured && (*/}
          {/*    <Badge className="bg-amber-500 text-white hover:bg-amber-600">*/}
          {/*      Wyróżnione*/}
          {/*    </Badge>*/}
          {/*  )}*/}
          {/*  {listing.isNew && (*/}
          {/*    <Badge className="bg-emerald-500 text-white hover:bg-emerald-600">*/}
          {/*      Nowe*/}
          {/*    </Badge>*/}
          {/*  )}*/}
          {/*</div>*/}
        </div>
        <div className="flex flex-1 flex-col p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                {/*<Badge variant="secondary">*/}
                {/*  {listing.sellerType === "dealer" ? "Dealer" : "Prywatny"}*/}
                {/*</Badge>*/}
              </div>
              <Link href={`/oferta/${listing.id}`}>
                <h3 className="mt-2 text-lg font-semibold transition-colors hover:text-primary">
                  {listing.title}
                </h3>
              </Link>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0"
              onClick={() => toggleFavorite(listing.id)}
            >
              <Heart
                className={`h-5 w-5 transition-colors ${
                  isFavorite(listing.id)
                    ? "fill-red-500 text-red-500"
                    : "text-muted-foreground"
                }`}
              />
            </Button>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              <span>{listing.carDetails.year}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Gauge className="h-4 w-4" />
              <span>
                {listing.carDetails.mileage.toLocaleString("pl-PL")} km
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Fuel className="h-4 w-4" />
              <span>{formatFuelType(listing.carDetails.fuelType)}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Settings2 className="h-4 w-4" />
              <span>{formatTransmission(listing.carDetails.transmission)}</span>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{listing.location}</span>
          </div>
          <div className="mt-auto flex items-end justify-between pt-4">
            <p className="text-2xl font-bold">
              {listing.price.toLocaleString("pl-PL")} PLN
            </p>
            <Link href={`/oferta/${listing.id}`} className={buttonVariants()}>
              Zobacz ofertę
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
};
