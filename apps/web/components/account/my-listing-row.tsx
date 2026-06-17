import Image from "next/image";
import Link from "next/link";
import { Calendar, Fuel, Gauge, MapPin, Settings2 } from "lucide-react";
import { Listing } from "@/lib/listing";
import { formatFuelType, formatTransmission } from "@/lib/car-labels";
import { Badge } from "@carvia/ui/badge";
import { buttonVariants } from "@carvia/ui/button";
import { Card } from "@carvia/ui/card";
import CarPlaceholderLight from "@/assets/car-placeholder-light.png";

const STATUS_LABELS: Record<string, string> = {
  active: "Aktywne",
  inactive: "Nieaktywne",
  sold: "Sprzedane",
};

interface MyListingRowProps {
  listing: Listing;
}

export const MyListingRow = ({ listing }: MyListingRowProps) => {
  const thumbnailUrl =
    listing.images?.length > 0
      ? `/api/images/${listing.images[0]?.filename}`
      : CarPlaceholderLight;
  const price = Number(listing.price);

  return (
    <Card className="group overflow-hidden py-0 transition-all hover:shadow-lg">
      <div className="flex flex-col sm:flex-row">
        <div className="relative aspect-16/10 w-full overflow-hidden sm:aspect-4/3 sm:w-64 md:w-80">
          <Link href={`/oferta/${listing.id}`}>
            <Image
              src={thumbnailUrl}
              alt={listing.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
        </div>
        <div className="flex flex-1 flex-col p-4 text-left">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">
                  {STATUS_LABELS[listing.status] ?? listing.status}
                </Badge>
              </div>
              <Link href={`/oferta/${listing.id}`}>
                <h3 className="mt-2 text-lg font-semibold transition-colors hover:text-primary">
                  {listing.title}
                </h3>
              </Link>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 shrink-0" />
              <span>{listing.carDetails?.year ?? "—"}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Gauge className="h-4 w-4 shrink-0" />
              <span>
                {listing.carDetails?.mileage != null
                  ? `${listing.carDetails.mileage.toLocaleString("pl-PL")} km`
                  : "—"}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Fuel className="h-4 w-4 shrink-0" />
              <span>
                {listing.carDetails?.fuelType
                  ? formatFuelType(listing.carDetails.fuelType)
                  : "—"}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Settings2 className="h-4 w-4 shrink-0" />
              <span>
                {listing.carDetails?.transmission
                  ? formatTransmission(listing.carDetails.transmission)
                  : "—"}
              </span>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0" />
            <span>{listing.location}</span>
          </div>
          <div className="mt-auto flex items-end justify-between pt-4">
            <p className="text-2xl font-bold">
              {Number.isFinite(price)
                ? `${price.toLocaleString("pl-PL")} PLN`
                : `${listing.price} PLN`}
            </p>
            <Link
              href={`/oferta/${listing.id}`}
              className={buttonVariants()}
            >
              Zobacz ofertę
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
};
