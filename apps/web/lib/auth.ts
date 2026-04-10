import { env } from "@/env";
import { unauthorized } from "next/navigation";
import { apiFetch } from "@/lib/api-fetch";

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: number;
  email: string;
  message?: undefined;
}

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
    throw new Error(body?.message || "Login Error");
  }

  const data: AuthResponse = await res.json();

  if (data.accessToken && data.refreshToken) {
    localStorage.setItem("access_token", data.accessToken);
    localStorage.setItem("refresh_token", data.refreshToken);
  }

  return data;
};

export const refresh = async () => {
  const refreshToken = localStorage.getItem("refresh_token");
  console.log("token", refreshToken);
  const res = await fetch(`${env.NEXT_PUBLIC_API_URL}/auth/refresh-token`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  });

  if (!res.ok) throw new Error("Refresh failed");

  const data = await res.json();

  localStorage.setItem("access_token", data.accessToken);
  localStorage.setItem("refresh_token", data.refreshToken);

  return data.accessToken;
};

export const logout = () => {
  localStorage.removeItem("access_token");
};

export const getProfile = async (): Promise<AuthResponse["user"]> => {
  const res = await apiFetch(`${env.NEXT_PUBLIC_API_URL}/auth/profile`);

  if (!res.ok) return unauthorized();
  return res.json();
};
