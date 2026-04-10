import { refresh } from "@/lib/auth";

const getToken = () => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("access_token");
};

export const apiFetch = async (
  input: string | URL | Request,
  options?: RequestInit,
) => {
  let accessToken = getToken();

  const makeRequest = async (accessToken: string | null) => {
    return await fetch(input, {
      ...options,
      headers: {
        ...options?.headers,
        Authorization: `Bearer ${accessToken}`,
      },
    });
  };

  let res = await makeRequest(accessToken);

  if (res.status === 401) {
    accessToken = await refresh();
    res = await makeRequest(accessToken);
  }

  return res;
};
