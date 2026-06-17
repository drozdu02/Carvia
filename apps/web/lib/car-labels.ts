import { BodyType, FuelType, Transmission } from "@carvia/shared";

export const FUEL_TYPE_LABELS: Record<string, string> = {
  [FuelType.PETROL]: "Benzyna",
  [FuelType.DIESEL]: "Diesel",
  [FuelType.ELECTRIC]: "Elektryczny",
  [FuelType.HYBRID]: "Hybryda",
  [FuelType.LPG]: "LPG",
};

export const TRANSMISSION_LABELS: Record<string, string> = {
  [Transmission.MANUAL]: "Manualna",
  [Transmission.AUTOMATIC]: "Automatyczna",
  [Transmission.SEMI_AUTOMATIC]: "Półautomatyczna",
};

export const BODY_TYPE_LABELS: Record<string, string> = {
  [BodyType.SEDAN]: "Sedan",
  [BodyType.HATCHBACK]: "Hatchback",
  [BodyType.SUV]: "SUV",
  [BodyType.COUPE]: "Coupé",
  [BodyType.CONVERTIBLE]: "Kabriolet",
  [BodyType.WAGON]: "Kombi",
  [BodyType.VAN]: "Van",
  [BodyType.PICKUP]: "Pickup",
};

const normalizeKey = (value: string) => value.toUpperCase().replace(/-/g, "_");

export const formatFuelType = (value: string) =>
  FUEL_TYPE_LABELS[normalizeKey(value)] ?? value;

export const formatTransmission = (value: string) =>
  TRANSMISSION_LABELS[normalizeKey(value)] ?? value;

export const formatBodyType = (value: string) =>
  BODY_TYPE_LABELS[value.toLowerCase()] ??
  BODY_TYPE_LABELS[normalizeKey(value)] ??
  value;
