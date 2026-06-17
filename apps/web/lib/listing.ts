import {
  BodyType,
  CarEquipment,
  FuelType,
  ListingStatus,
  Transmission,
} from "@carvia/shared";
import { env } from "@/env";
import {
  ListingFilters,
  listingFiltersToApiParams,
} from "@/lib/listing-filters";

export class Car {
  id!: number;
  brand!: string;
  model!: string;
}

export class CarDetails {
  id!: number;
  car!: Car;
  year!: number;
  mileage!: number;
  fuelType!: FuelType;
  transmission!: Transmission;
  bodyType!: BodyType;
  engineSize!: number;
  power!: number;
  color!: string;
  vin!: string;
  doors!: number;
  equipment?: CarEquipment[];
}

export class User {
  id!: number;
  name!: string;
  email!: string;
}

export class ListingImage {
  id!: number;
  filename!: string;
  url!: string;
  createdAt!: Date;
}

export class Listing {
  id!: number;
  title!: string;
  description!: string;
  price!: number;
  status!: ListingStatus;
  location!: string;
  author!: User;
  carDetails!: CarDetails;
  images!: ListingImage[];
  createdAt!: Date;
  updatedAt!: Date;
  phoneNumber!: string;
}

export const getListingById = async (id: string): Promise<Listing | null> => {
  const res = await fetch(`${env.NEXT_PUBLIC_API_URL}/listing/${id}`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    return null;
  }

  return res.json() as Promise<Listing>;
};

export const getListings = async (
  filters: ListingFilters = {},
): Promise<Listing[]> => {
  const query = listingFiltersToApiParams(filters).toString();
  const res = await fetch(
    `${env.NEXT_PUBLIC_API_URL}/listing${query ? `?${query}` : ""}`,
    { cache: "no-store" },
  );

  if (!res.ok) {
    return [];
  }

  return res.json() as Promise<Listing[]>;
};
