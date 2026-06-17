import type { Metadata } from "next";
import { CarOfferForm } from "@/components/create-offer-form/full-form";

export const metadata: Metadata = {
  title: "Dodaj ogłoszenie - Carvia",
  description: "Wystaw nowe ogłoszenie sprzedaży samochodu na Carvia",
};

const CreateOfferPage = () => {
  return (
    <div className="min-h-screen bg-muted/30">
      <main className="container mx-auto max-w-3xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight">
            Dodaj ogłoszenie
          </h1>
          <p className="mt-1 text-muted-foreground">
            Wypełnij poniższy formularz, aby wystawić swój samochód na sprzedaż
          </p>
        </div>

        <CarOfferForm />
      </main>
    </div>
  );
};

export default CreateOfferPage;