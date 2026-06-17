import { env } from "@/env";
import { apiFetch } from "@/lib/api-fetch";
import { UpdateUserPayload, UserProfile } from "@/lib/user.types";

export type { UpdateUserPayload, UserProfile };

const parseErrorMessage = async (res: Response, fallback: string) => {
  const body = await res.json().catch(() => ({}));
  return Array.isArray(body?.message)
    ? body.message.join(", ")
    : body?.message || fallback;
};

export const updateCurrentUser = async (payload: UpdateUserPayload) => {
  const res = await apiFetch(`${env.NEXT_PUBLIC_API_URL}/user/me`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(
      await parseErrorMessage(res, "Nie udało się zaktualizować konta"),
    );
  }

  return res.json() as Promise<UserProfile>;
};

export const deleteCurrentUser = async () => {
  const res = await apiFetch(`${env.NEXT_PUBLIC_API_URL}/user/me`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error(
      await parseErrorMessage(res, "Nie udało się usunąć konta"),
    );
  }

  return res.json() as Promise<{ message: string }>;
};

export const requestPasswordReset = async (email: string) => {
  const res = await fetch(`${env.NEXT_PUBLIC_API_URL}/user/forgot-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  if (!res.ok) {
    throw new Error(
      await parseErrorMessage(res, "Nie udało się wysłać linku resetującego"),
    );
  }

  return res.json() as Promise<{ message: string }>;
};
