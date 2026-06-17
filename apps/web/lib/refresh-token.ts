import { env } from "@/env";

export const refreshAccessToken = async (
  cookieHeader?: string,
): Promise<boolean> => {
  const res = await fetch(`${env.NEXT_PUBLIC_API_URL}/auth/refresh-token`, {
    method: "POST",
    ...(cookieHeader
      ? { headers: { cookie: cookieHeader }, cache: "no-store" as const }
      : { credentials: "include" }),
  });

  return res.ok;
};
