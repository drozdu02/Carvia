import { notFound, redirect } from "next/navigation";
import { getListingById } from "@/lib/listing";

interface LegacySlugPageProps {
  params: Promise<{ slug: string }>;
}

const LegacySlugPage = async ({ params }: LegacySlugPageProps) => {
  const { slug } = await params;

  if (/^\d+$/.test(slug)) {
    redirect(`/oferta/${slug}`);
  }

  const offer = await getListingById(slug);

  if (!offer) {
    notFound();
  }

  redirect(`/oferta/${offer.id}`);
};

export default LegacySlugPage;
