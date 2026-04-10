"use client";

import { Button } from "@carvia/ui/button";
import { Check, Plus } from "lucide-react";
import { StepOne } from "@/components/create-offer-form/step-one";
import { useCreateOffer } from "@/app/(protected)/create/_hooks/use-create-offer";
import { FormProvider } from "react-hook-form";

const driveTypes = [
  "Na przednie koła",
  "Na tylne koła",
  "4x4 (stały)",
  "4x4 (dołączany)",
];

const colorOptions = [
  "Biały",
  "Czarny",
  "Srebrny",
  "Szary",
  "Niebieski",
  "Czerwony",
  "Zielony",
  "Brązowy",
  "Beżowy",
  "Złoty",
  "Pomarańczowy",
  "Inny",
];

const equipmentCategories = {
  bezpieczenstwo: {
    label: "Bezpieczeństwo",
    items: [
      "ABS",
      "ESP",
      "ASR",
      "Poduszka powietrzna kierowcy",
      "Poduszka powietrzna pasażera",
      "Poduszki boczne przednie",
      "Kurtyny powietrzne",
      "Isofix",
      "Czujniki parkowania przód",
      "Czujniki parkowania tył",
      "Kamera cofania",
      "Asystent pasa ruchu",
      "System Start-Stop",
    ],
  },
  komfort: {
    label: "Komfort",
    items: [
      "Klimatyzacja manualna",
      "Klimatyzacja automatyczna",
      "Klimatyzacja dwustrefowa",
      "Podgrzewane fotele",
      "Podgrzewana kierownica",
      "Elektryczne szyby przednie",
      "Elektryczne szyby tylne",
      "Elektryczne lusterka",
      "Podgrzewane lusterka",
      "Tempomat",
      "Tempomat aktywny",
      "Czujnik deszczu",
      "Czujnik zmierzchu",
    ],
  },
  multimedia: {
    label: "Multimedia i nawigacja",
    items: [
      "Radio",
      "CD",
      "USB",
      "AUX",
      "Bluetooth",
      "Nawigacja GPS",
      "Apple CarPlay",
      "Android Auto",
      "System nagłośnienia premium",
      "Wyświetlacz head-up",
      "Ekran dotykowy",
      "Ładowanie bezprzewodowe",
    ],
  },
  wyglad: {
    label: "Wygląd",
    items: [
      "Felgi aluminiowe",
      "Przyciemniane szyby",
      "Relingi dachowe",
      "Szyberdach",
      "Dach panoramiczny",
      "Światła LED",
      "Światła xenon",
      "Światła do jazdy dziennej",
      "Czujnik martwego pola",
    ],
  },
};

export const CarOfferForm = () => {
  const steps = [
    { number: 1, label: "Basic" },
    { number: 2, label: "Szczegóły" },
    { number: 3, label: "Wyposażenie" },
    // { number: 4, label: "Zdjęcia" },
    // { number: 5, label: "Kontakt" },
  ];

  const { step: currentStep, nextStep, prevStep, form } = useCreateOffer();

  return (
    <div className="space-y-6">
      {/* Progress Steps */}
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center">
            <button
              // onClick={() => setCurrentStep(step.number)}
              className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                currentStep === step.number
                  ? "bg-primary text-primary-foreground"
                  : currentStep > step.number
                    ? "bg-primary/20 text-primary"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {currentStep > step.number ? (
                <Check className="h-5 w-5" />
              ) : (
                step.number
              )}
            </button>
            <span
              className={`ml-2 hidden text-sm sm:inline ${
                currentStep === step.number
                  ? "font-medium text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {step.label}
            </span>
            {index < steps.length - 1 && (
              <div
                className={`mx-4 h-0.5 w-full sm:w-16 ${
                  currentStep > step.number ? "bg-primary" : "bg-muted"
                }`}
              />
            )}
          </div>
        ))}
      </div>
      <FormProvider {...form}>
        {currentStep === 1 && <StepOne />}

        {currentStep === 2 && <h1>step 2</h1>}

        {currentStep === 3 && <h1>step 3</h1>}
      </FormProvider>

      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => prevStep()}
          disabled={currentStep === 1}
        >
          Back
        </Button>

        {currentStep < steps.length - 1 ? (
          <Button onClick={() => nextStep()}>Next</Button>
        ) : (
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Dodaj ogłoszenie
          </Button>
        )}
      </div>
    </div>
  );
};
