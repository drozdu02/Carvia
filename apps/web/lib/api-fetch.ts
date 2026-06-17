import { refreshAccessToken } from "@/lib/refresh-token";
import { redirectToLoginClient } from "@/lib/session";

export const apiFetch = async (
  input: string | URL | Request,
  options?: RequestInit,
) => {
  const makeRequest = async () =>
    fetch(input, {
      ...options,
      credentials: "include",
      headers: options?.headers,
    });

  let res = await makeRequest();

  if (res.status === 401) {
    const refreshed = await refreshAccessToken();

    if (!refreshed) {
      redirectToLoginClient();
      throw new Error("Sesja wygasła");
    }

    res = await makeRequest();

    if (res.status === 401) {
      redirectToLoginClient();
      throw new Error("Sesja wygasła");
    }
  }

  return res;
};
