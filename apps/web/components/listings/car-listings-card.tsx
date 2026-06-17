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

interface CarListingCardProps {
  listing: Listing;
}

export const CarListingsCard = ({ listing }: CarListingCardProps) => {
  const { isFavorite, toggleFavorite } = useFavorite();

  const thumbnailUrl =
    listing.images && listing.images.length > 0
      ? `/api/images/${listing.images[0]?.filename}`
      : CarPlaceholderLight;

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg pt-0">
      <div className="relative aspect-16/10 overflow-hidden">
        <Link href={`/oferta/${listing.id}`}>
          <Image
            src={thumbnailUrl}
            alt={listing.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        {/*<div className="absolute left-3 top-3 flex flex-wrap gap-2">*/}
        {/*  {car.featured && (*/}
        {/*    <Badge className="bg-amber-500 text-white hover:bg-amber-600">*/}
        {/*      Wyróżnione*/}
        {/*    </Badge>*/}
        {/*  )}*/}
        {/*  {car.isNew && (*/}
        {/*    <Badge className="bg-emerald-500 text-white hover:bg-emerald-600">*/}
        {/*      Nowe*/}
        {/*    </Badge>*/}
        {/*  )}*/}
        {/*  <Badge*/}
        {/*    variant="secondary"*/}
        {/*    className="bg-background/90 backdrop-blur-sm"*/}
        {/*  >*/}
        {/*    {car.sellerType === "dealer" ? "Dealer" : "Prywatny"}*/}
        {/*  </Badge>*/}
        {/*</div>*/}
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-3 top-3 h-9 w-9 rounded-full bg-background/90 backdrop-blur-sm hover:bg-background"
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
      <div className="p-4">
        <Link href={`/oferta/${listing.id}`}>
          <h3 className="line-clamp-1 font-semibold transition-colors hover:text-primary">
            {listing.title}
          </h3>
        </Link>
        <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            <span>{listing.carDetails.year}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge className="h-4 w-4" />
            <span>{listing.carDetails.mileage.toLocaleString("pl-PL")} km</span>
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
        <div className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{listing.location}</span>
        </div>
        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-2xl font-bold">
              {listing.price.toLocaleString("pl-PL")} PLN
            </p>
          </div>

          <Link
            href={`/oferta/${listing.id}`}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Zobacz
          </Link>
        </div>
      </div>
    </Card>
  );
};
