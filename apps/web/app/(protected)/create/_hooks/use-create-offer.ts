import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { env } from "@/env";
import { apiFetch } from "@/lib/api-fetch";
import DOMPurify from "isomorphic-dompurify";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  BodyType,
  BRANDS,
  CAR_EQUIPMENT_VALUES,
  CarEquipment,
  FuelType,
  Transmission,
} from "@carvia/shared";

const currentYear = new Date().getFullYear();

const carDetailsSchema = z.object({
  brand: z.enum(BRANDS as [string, ...string[]], {
    error: "Wybierz markę",
  }),
  model: z.string().min(1, "Podaj model"),
  year: z
    .number({ error: "Podaj rok produkcji" })
    .min(1885, "Podaj prawidłowy rok")
    .max(currentYear, "Rok nie może być z przyszłości"),
  mileage: z.number({ error: "Podaj przebieg" }).min(0, "Przebieg nie może być ujemny"),
  fuelType: z.enum(Object.values(FuelType) as [FuelType, ...FuelType[]], {
    error: "Wybierz rodzaj paliwa",
  }),
  transmission: z.enum(
    Object.values(Transmission) as [Transmission, ...Transmission[]],
    { error: "Wybierz skrzynię biegów" },
  ),
  bodyType: z.enum(Object.values(BodyType) as [BodyType, ...BodyType[]], {
    error: "Wybierz typ nadwozia",
  }),
  engineSize: z.number({ error: "Podaj pojemność silnika" }).min(1),
  power: z.number({ error: "Podaj moc silnika" }).min(1),
  color: z.string().min(1, "Podaj kolor"),
  vin: z.string().length(17, "VIN musi mieć 17 znaków"),
  doors: z
    .number({ error: "Podaj liczbę drzwi" })
    .min(2, "Minimum 2 drzwi")
    .max(5, "Maksymalnie 5 drzwi"),
  equipment: z
    .array(
      z.enum(
        CAR_EQUIPMENT_VALUES as [CarEquipment, ...CarEquipment[]],
      ),
    )
    .optional(),
});

const listingSchema = z.object({
  title: z.string().min(1, "Podaj tytuł ogłoszenia"),
  description: z.string().min(1, "Podaj opis ogłoszenia"),
  price: z.number({ error: "Podaj cenę" }).min(1, "Cena musi być większa od 0"),
  location: z.string().min(1, "Podaj lokalizację"),
  category: z.string().min(1, "Wybierz kategorię"),
  phoneNumber: z.string().min(9, "Podaj numer telefonu"),
});

const fullSchema = listingSchema
  .extend({ carDetails: carDetailsSchema })
  .extend({
    images: z
      .array(z.instanceof(File))
      .min(1, "Dodaj co najmniej jedno zdjęcie")
      .optional(),
  });

export type CreateOfferFormValues = z.infer<typeof fullSchema>;

const step1Fields = [
  "carDetails.brand",
  "carDetails.model",
  "carDetails.year",
  "carDetails.mileage",
  "carDetails.fuelType",
  "carDetails.transmission",
  "carDetails.bodyType",
  "carDetails.engineSize",
  "carDetails.power",
  "carDetails.color",
  "carDetails.vin",
  "carDetails.doors",
] as const;

const step2Fields = Object.keys(listingSchema.shape) as (keyof z.infer<
  typeof listingSchema
>)[];

export const useCreateOffer = () => {
  const [step, setStep] = useState(1);
  const router = useRouter();

  const form = useForm<CreateOfferFormValues>({
    resolver: zodResolver(fullSchema),
    mode: "onChange",
    defaultValues: {
      title: "",
      description: "",
      price: undefined,
      location: "",
      category: "",
      phoneNumber: "",
      carDetails: {
        brand: "",
        model: "",
        year: undefined,
        mileage: undefined,
        fuelType: undefined,
        transmission: undefined,
        bodyType: undefined,
        engineSize: undefined,
        power: undefined,
        color: "",
        vin: "",
        doors: undefined,
        equipment: [],
      },
      images: [],
    },
  });

  const nextStep = async () => {
    const fields =
      step === 1 ? [...step1Fields] : step === 2 ? [...step2Fields] : [];
    const isValid = fields.length === 0 || (await form.trigger(fields));

    if (isValid) setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  const onSubmit = form.handleSubmit(async (data) => {
    const imagesValid = await form.trigger("images");
    if (!imagesValid) return;

    try {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append(
      "description",
      DOMPurify.sanitize(data.description, {
        USE_PROFILES: { html: true },
      }),
    );
    formData.append("price", data.price.toString());
    formData.append("location", data.location);
    formData.append("category", data.category);
    formData.append("phoneNumber", data.phoneNumber);

    formData.append("carDetails", JSON.stringify(data.carDetails));

    if (data.images && data.images.length > 0) {
      data.images.forEach((file) => {
        formData.append("images", file);
      });
    }

    const res = await apiFetch(`${env.NEXT_PUBLIC_API_URL}/listing/create`, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      const message = Array.isArray(body?.message)
        ? body.message.join(", ")
        : body?.message || "Nie udało się dodać ogłoszenia";
      throw new Error(message);
    }

    router.push("/");
    } catch (error) {
      form.setError("root", {
        message:
          error instanceof Error ? error.message : "Nie udało się dodać ogłoszenia",
      });
    }
  });

  return {
    control: form.control,
    onSubmit,
    isSubmitting: form.formState.isSubmitting,
    nextStep,
    prevStep,
    step,
    form,
  };
};
