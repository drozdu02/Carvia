import { notFound } from "next/navigation";
import { CarGallery } from "@/components/car/car-gallery";
import { CarHeader } from "@/components/car/car-header";
import { CarKeySpecs } from "@/components/car/car-key-specs";
import { CarDescription } from "@/components/car/car-description";
import { CarEquipment } from "@/components/car/car-equipment";
import { PriceCard } from "@/components/car/car-price-card";
import { SellerCard } from "@/components/car/car-seller-card";
import { CarDetails as CarDetailsComponent } from "@/components/car/car-details";
import { getListingById } from "@/lib/listing";

interface OfferPageProps {
  params: Promise<{ id: string }>;
}

const OfferPage = async ({ params }: OfferPageProps) => {
  const { id } = await params;

  const offer = await getListingById(id);

  if (!offer) {
    notFound();
  }

  return (
    <main className="container mx-auto px-4 py-6">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <CarGallery images={offer.images ?? []} />
          <CarHeader title={offer.title} location={offer.location} />
          <CarKeySpecs {...offer.carDetails} />
          <CarDescription description={offer.description} />
          {offer.carDetails?.car && (
            <CarDetailsComponent
              {...offer.carDetails.car}
              {...offer.carDetails}
            />
          )}
          <CarEquipment equipment={offer.carDetails?.equipment} />
        </div>

        <div className="space-y-6 lg:sticky lg:top-5 lg:self-start">
          <PriceCard price={offer.price} />
          <SellerCard name={offer.author.name} phone={offer.phoneNumber} />
        </div>
      </div>
    </main>
  );
};

export default OfferPage;
