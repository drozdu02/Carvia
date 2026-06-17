import { env } from "@/env";
import { apiFetch } from "@/lib/api-fetch";
import { BRANDS } from "@carvia/shared";

export interface PredictResponse {
  classId: number;
  confidence: number;
  allProbabilities: number[];
  carType: string;
  probability: string;
}

const CAR_TYPE_MAP: Record<string, { brand: string; model: string }> = {
  i30n: { brand: "Hyundai", model: "i30 N" },
  rs3: { brand: "Audi", model: "RS3" },
};

export const mapCarTypeToDetails = (
  carType: string,
): { brand: string; model: string } | null => {
  const mapped = CAR_TYPE_MAP[carType.toLowerCase()];
  if (!mapped) return null;

  if (!BRANDS.includes(mapped.brand)) return null;

  return mapped;
};

export const predictCarFromImage = async (
  file: File,
): Promise<PredictResponse> => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await apiFetch(`${env.NEXT_PUBLIC_API_URL}/predict`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const message = Array.isArray(body?.message)
      ? body.message.join(", ")
      : body?.message || "Nie udało się rozpoznać pojazdu";
    throw new Error(message);
  }

  return res.json() as Promise<PredictResponse>;
};
