import { env } from "@/env";
import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api-fetch";
import { refreshAccessToken } from "@/lib/refresh-token";
import { LOGIN_WITH_EXPIRED_SESSION } from "@/lib/session";

export interface AuthUser {
  user: number;
  email: string;
}

export interface LoginRequiresVerification {
  message: string;
  requiresVerification: true;
  email: string;
}

export type LoginResponse = AuthUser | LoginRequiresVerification;

export const isVerificationRequired = (
  data: LoginResponse,
): data is LoginRequiresVerification =>
  "requiresVerification" in data && data.requiresVerification === true;

export const register = async (name: string, email: string, password: string) => {
  const res = await fetch(`${env.NEXT_PUBLIC_API_URL}/user/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const message = Array.isArray(body?.message)
      ? body.message.join(", ")
      : body?.message || "Rejestracja nie powiodła się";
    throw new Error(message);
  }

  return res.json() as Promise<{ message: string }>;
};

export const verifyAccount = async (email: string, otp: string) => {
  const res = await fetch(`${env.NEXT_PUBLIC_API_URL}/auth/verify-account`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, otp }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const message = Array.isArray(body?.message)
      ? body.message.join(", ")
      : body?.message || "Weryfikacja nie powiodła się";
    throw new Error(message);
  }

  return res.json() as Promise<{ message: string; email: string }>;
};

export const resendOtp = async (email: string) => {
  const res = await fetch(`${env.NEXT_PUBLIC_API_URL}/user/resend-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const message = Array.isArray(body?.message)
      ? body.message.join(", ")
      : body?.message || "Nie udało się wysłać kodu ponownie";
    throw new Error(message);
  }

  return res.json() as Promise<{ message: string }>;
};

export const login = async (
  email: string,
  password: string,
  rememberMe?: boolean,
) => {
  const res = await fetch(`${env.NEXT_PUBLIC_API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password, rememberMe }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body?.message || "Logowanie nie powiodło się");
  }

  return res.json() as Promise<LoginResponse>;
};

export const refresh = async () => {
  const ok = await refreshAccessToken();
  if (!ok) throw new Error("Odświeżenie sesji nie powiodło się");
  return { message: "Sesja została odświeżona" };
};

export const logout = async () => {
  await fetch(`${env.NEXT_PUBLIC_API_URL}/auth/logout`, {
    method: "POST",
    credentials: "include",
  });
};

export const getProfile = async (): Promise<AuthUser["user"]> => {
  const res = await apiFetch(`${env.NEXT_PUBLIC_API_URL}/auth/profile`);

  if (!res.ok) redirect(LOGIN_WITH_EXPIRED_SESSION);
  const data = await res.json();
  return data.user;
};
