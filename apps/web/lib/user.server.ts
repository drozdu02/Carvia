import { serverApiFetch } from "@/lib/server-api";
import { UserProfile } from "@/lib/user.types";

export const getCurrentUser = async (): Promise<UserProfile | null> => {
  const res = await serverApiFetch("/user/me");

  if (!res.ok) {
    return null;
  }

  return res.json() as Promise<UserProfile>;
};
