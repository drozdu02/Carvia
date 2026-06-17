import { serverApiFetch } from "@/lib/server-api";
import { Listing } from "@/lib/listing";

export const getMyListings = async (): Promise<Listing[]> => {
  const res = await serverApiFetch("/listing/me");

  if (!res.ok) {
    return [];
  }

  return res.json() as Promise<Listing[]>;
};
