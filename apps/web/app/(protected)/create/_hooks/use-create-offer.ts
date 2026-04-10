import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { env } from "@/env";
import { apiFetch } from "@/lib/api-fetch";
import DOMPurify from "isomorphic-dompurify";
import { useState } from "react";

export const brands: string[] = [
  "Toyota",
  "Volkswagen",
  "Ford",
  "Honda",
  "Chevrolet",
  "Nissan",
  "BMW",
  "Mercedes-Benz",
  "Audi",
  "Hyundai",
  "Kia",
  "Peugeot",
  "Renault",
  "Citroën",
  "Fiat",
  "Skoda",
  "SEAT",
  "Cupra",
  "Volvo",
  "Mazda",
  "Subaru",
  "Suzuki",
  "Mitsubishi",
  "Lexus",
  "Infiniti",
  "Acura",
  "Genesis",
  "Dacia",
  "Alfa Romeo",
  "Lancia",
  "Ferrari",
  "Lamborghini",
  "Maserati",
  "Pagani",
  "Bugatti",
  "McLaren",
  "Aston Martin",
  "Bentley",
  "Rolls-Royce",
  "Mini",
  "Jaguar",
  "Land Rover",
  "Porsche",
  "Opel",
  "Vauxhall",
  "Chrysler",
  "Dodge",
  "Jeep",
  "Ram",
  "Cadillac",
  "GMC",
  "Buick",
  "Lincoln",
  "Tesla",
  "Rivian",
  "Lucid",
  "Polestar",
  "BYD",
  "NIO",
  "XPeng",
  "Geely",
  "Great Wall",
  "Chery",
  "SAIC",
  "BAIC",
  "FAW",
  "Dongfeng",
  "Haval",
  "Wuling",
  "Zotye",
  "Tata",
  "Mahindra",
  "Maruti Suzuki",
  "Perodua",
  "Proton",
  "Holden",
  "HSV",
  "Isuzu",
  "Scion",
  "Smart",
  "Maybach",
  "Hummer",
  "Saturn",
  "Oldsmobile",
  "Pontiac",
  "Saab",
  "Rover",
  "MG",
  "Daewoo",
  "SsangYong",
  "Koenigsegg",
  "Rimac",
  "Lotus",
  "TVR",
  "Morgan",
  "Caterham",
  "BAC",
  "De Tomaso",
  "Spyker",
  "Artega",
  "Wiesmann",
  "Ginetta",
  "Ascari",
  "Saleen",
  "SSC",
  "Vector",
  "Panoz",
  "Fisker",
  "Aptera",
  "VinFast",
  "Hongqi",
  "Aixam",
  "Ligier",
  "Microcar",
  "Tazzari",
  "Zenos",
  "Donkervoort",
  "Dallara",
  "Brabus",
  "Alpina",
  "ABT",
];

export enum FuelType {
  PETROL = "PETROL",
  DIESEL = "DIESEL",
  ELECTRIC = "ELECTRIC",
  HYBRID = "HYBRID",
  LPG = "LPG",
}

export enum Transmission {
  MANUAL = "MANUAL",
  AUTOMATIC = "AUTOMATIC",
  SEMI_AUTOMATIC = "SEMI_AUTOMATIC",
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

const fuelTypeEnum = z.enum(FuelType);

const transmissionEnum = z.enum(Transmission);

const brandEnum = z.enum(brands);

const bodyTypeEnum = z.enum(BodyType);

const currentYear = new Date().getFullYear();

// const createOfferSchema = z.object({
//   title: z.string().min(1, "Title is required"),
//   description: z.string().min(1, "Description is required"),
//   price: z.number().min(1, "Price must be a greater than  0"),
//   location: z.string().min(1, "Location is required"),
//   category: z.string().min(1, "Category is required"),
//   phoneNumber: z.string().min(1, "Phone number is required"),
//   carDetails: z.object({
//     brand: brandEnum,
//     model: z.string().min(1, "Model is required"),
//     year: z.number().min(1885).max(currentYear).optional(),
//     mileage: z.number().min(0).optional(),
//     fuelType: fuelTypeEnum,
//     transmission: transmissionEnum,
//     bodyType: bodyTypeEnum,
//     engineSize: z.number().min(0).optional(),
//     power: z.number().min(0).optional(),
//     color: z.string().min(1, "Color is required").optional(),
//     vin: z.string().min(1, "VIN is required"),
//     doors: z.number().min(1).max(5).optional(),
//   }),
//   images: z.file().array().optional(),
// });

export const useCreateOffer = () => {
  const [step, setStep] = useState(1);

  const step1 = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    price: z.number().min(1, "Price must be a greater than  0"),
    location: z.string().min(1, "Location is required"),
    category: z.string().min(1, "Category is required"),
    phoneNumber: z.string().min(1, "Phone number is required"),
  });

  const step2 = z.object({
    carDetails: z.object({
      brand: brandEnum,
      model: z.string().min(1, "Model is required"),
      year: z.number().min(1885).max(currentYear).optional(),
      mileage: z.number().min(0).optional(),
      fuelType: fuelTypeEnum,
      transmission: transmissionEnum,
      bodyType: bodyTypeEnum,
      engineSize: z.number().min(0).optional(),
      power: z.number().min(0).optional(),
      color: z.string().min(1, "Color is required").optional(),
      vin: z.string().min(1, "VIN is required"),
      doors: z.number().min(1).max(5).optional(),
    }),
  });

  const step3 = z.object({
    images: z.file().array().optional(),
  });

  const schemas = [step1, step2, step3];
  const fullSchema = step1.extend(step2.shape).extend(step3.shape);

  const form = useForm<z.infer<typeof fullSchema>>({
    resolver: zodResolver(schemas[step - 1]),
    mode: "onChange",
    defaultValues: {
      title: "Test",
      description: "test",
      price: 1234,
      location: "Waw",
      category: "test",
      phoneNumber: "123456789",
      carDetails: {
        brand: "Toyota",
        model: "123",
        year: 2020,
        mileage: 1234,
        fuelType: FuelType.ELECTRIC,
        transmission: Transmission.AUTOMATIC,
        bodyType: BodyType.SUV,
        engineSize: 123,
        power: 123,
        color: "blue",
        vin: "123ee",
        doors: 4,
      },
      images: [],
    },
  });

  const nextStep = async () => {
    const isValid = await form.trigger();

    if (isValid) setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  const onSubmit = form.handleSubmit(async (data) => {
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

    Object.entries(data.carDetails).forEach(([key, value]) => {
      formData.append(`carDetails[${key}]`, String(value));
    });

    if (data.images && data.images.length > 0) {
      Array.from(data.images).forEach((file) => {
        formData.append("images", file);
      });
    }

    const resData = await apiFetch(
      `${env.NEXT_PUBLIC_API_URL}/listing/create`,
      {
        method: "POST",
        body: formData,
      },
    );

    const dat = await resData.json();

    console.log(dat);
  });

  return { control: form.control, onSubmit, isSubmitting: form.formState.isSubmitting, nextStep, prevStep, step, form };
};
