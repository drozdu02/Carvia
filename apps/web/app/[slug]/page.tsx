import { notFound } from "next/navigation";
import { env } from "@/env";
import { CarGallery } from "@/components/car/car-gallery";
import { CarHeader } from "@/components/car/car-header";
import { CarKeySpecs } from "@/components/car/car-key-specs";
import { CarDescription } from "@/components/car/car-description";
import { CarEquipment } from "@/components/car/car-equipment";
import { PriceCard } from "@/components/car/car-price-card";
import { SellerCard } from "@/components/car/car-seller-card";
import { CarDetails as CarDetailsComponent } from "@/components/car/car-details";

interface OfferBySlugProps {
  params: Promise<{ slug: string }>;
}

export enum BodyType {
  SEDAN = "sedan",
  HATCHBACK = "hatchback",
  SUV = "suv",
  COUPE = "coupe",
  CONVERTIBLE = "convertible",
  WAGON = "wagon",
  VAN = "van",
  PICKUP = "pickup",
}

export enum Transmission {
  MANUAL = "MANUAL",
  AUTOMATIC = "AUTOMATIC",
  SEMI_AUTOMATIC = "SEMI_AUTOMATIC",
}

export enum FuelType {
  PETROL = "PETROL",
  DIESEL = "DIESEL",
  ELECTRIC = "ELECTRIC",
  HYBRID = "HYBRID",
  LPG = "LPG",
}

export class Car {
  id!: number;
  brand!: string;
  model!: string;
}

export enum ListingStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  SOLD = "sold",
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
  listing!: Listing;
}

export class User {
  id!: number;
  name!: string;
  email!: string;
  password!: string;
  accountStatus!: "verified" | "unverified";
  refreshToken?: string;
  refreshTokenExpiresAt?: Date;
}

export class ListingImage {
  id!: number;
  filename!: string;
  url!: string;
  createdAt!: Date;
  listing!: Listing;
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

const getOfferBySlug = async (slug: string) => {
  console.log("Fetching offer for slug:", slug);

  const res = await fetch(`${env.NEXT_PUBLIC_API_URL}/listing/${slug}`);

  const data = await res.json();

  return data as Listing;
};

// export const generateMetadata = async (
//   { params }: OfferBySlugProps,
//   parent: ResolvingMetadata,
// ): Promise<Metadata> => {
//   const { slug } = await params;
//
//   const offer = await getOfferBySlug(slug);
//
//   const metaDescription = DOMPurify.sanitize(offer.description, {
//     ALLOWED_TAGS: [],
//     KEEP_CONTENT: true,
//   })
//     .replace(/&nbsp;/g, " ")
//     .replace(/\s+/g, " ")
//     .trim()
//     .slice(0, 160);
//
//   return {
//     title: offer.title,
//     description: metaDescription,
//     openGraph: {
//       title: offer.title,
//       description: metaDescription,
//       images: [{ url: offer.images[0]?.url || "/default-image.jpg" }],
//     },
//   };
// };

const OfferBySlug = async ({ params }: OfferBySlugProps) => {
  const { slug } = await params;

  const offer = await getOfferBySlug(slug);

  if (!offer) notFound();

  return (
    <main className="container mx-auto px-4 py-6">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <CarGallery images={offer.images} />
          <CarHeader title={offer.title} location={offer.location} />
          <CarKeySpecs {...offer.carDetails} />
          <CarDescription description={offer.description} />
          <CarDetailsComponent
            {...offer.carDetails.car}
            {...offer.carDetails}
          />
          <CarEquipment />
        </div>

        <div className="space-y-6 lg:sticky lg:top-5 lg:self-start">
          <PriceCard price={offer.price} />
          <SellerCard name={offer.author.name} phone={offer.phoneNumber} />
        </div>
      </div>
    </main>
  );
};

export default OfferBySlug;
