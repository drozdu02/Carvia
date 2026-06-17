import { redirect } from "next/navigation";

interface OffersRedirectPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const OffersRedirectPage = async ({
  searchParams,
}: OffersRedirectPageProps) => {
  const params = await searchParams;
  const query = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) {
      value.forEach((item) => query.append(key, item));
    } else if (value) {
      query.set(key, value);
    }
  }

  const queryString = query.toString();
  redirect(queryString ? `/?${queryString}` : "/");
};

export default OffersRedirectPage;
