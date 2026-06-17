import { cookies } from "next/headers";
import { env } from "@/env";

const buildCookieHeader = (
  cookieStore: Awaited<ReturnType<typeof cookies>>,
) =>
  cookieStore
    .getAll()
    .map((cookie) => `${cookie.name}=${cookie.value}`)
    .join("; ");

const applySetCookieHeaders = async (setCookies: string[]) => {
  const cookieStore = await cookies();

  for (const header of setCookies) {
    const segments = header.split(";").map((part) => part.trim());
    const nameValue = segments[0];
    if (!nameValue) continue;

    const attributes = segments.slice(1);
    const separatorIndex = nameValue.indexOf("=");
    if (separatorIndex === -1) continue;

    const name = nameValue.slice(0, separatorIndex);
    const value = nameValue.slice(separatorIndex + 1);
    const options: {
      httpOnly?: boolean;
      secure?: boolean;
      sameSite?: "lax" | "strict" | "none";
      maxAge?: number;
      path?: string;
    } = { path: "/" };

    for (const attribute of attributes) {
      const [rawKey, val] = attribute.split("=").map((part) => part.trim());
      if (!rawKey) continue;

      const normalizedKey = rawKey.toLowerCase();

      if (normalizedKey === "httponly") options.httpOnly = true;
      else if (normalizedKey === "secure") options.secure = true;
      else if (normalizedKey === "max-age" && val) options.maxAge = Number(val);
      else if (normalizedKey === "path" && val) options.path = val;
      else if (normalizedKey === "samesite" && val) {
        options.sameSite = val.toLowerCase() as "lax" | "strict" | "none";
      }
    }

    cookieStore.set(name, value, options);
  }
};

const refreshTokensOnServer = async (cookieHeader: string): Promise<boolean> => {
  const refreshRes = await fetch(`${env.NEXT_PUBLIC_API_URL}/auth/refresh-token`, {
    method: "POST",
    headers: cookieHeader ? { cookie: cookieHeader } : {},
    cache: "no-store",
  });

  if (!refreshRes.ok) return false;

  const setCookies = refreshRes.headers.getSetCookie?.() ?? [];
  if (setCookies.length > 0) {
    await applySetCookieHeaders(setCookies);
  }

  return true;
};

export const serverApiFetch = async (
  path: string,
  options: RequestInit = {},
  retried = false,
): Promise<Response> => {
  const cookieStore = await cookies();
  const cookieHeader = buildCookieHeader(cookieStore);

  const url = path.startsWith("http")
    ? path
    : `${env.NEXT_PUBLIC_API_URL}${path}`;

  const res = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      ...(cookieHeader ? { cookie: cookieHeader } : {}),
    },
    cache: "no-store",
  });

  if (res.status === 401 && !retried) {
    const refreshed = await refreshTokensOnServer(cookieHeader);
    if (refreshed) {
      return serverApiFetch(path, options, true);
    }
  }

  return res;
};
