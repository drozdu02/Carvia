import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LOGIN_WITH_EXPIRED_SESSION } from "@/lib/session";
import { AccountSettings } from "@/components/account/account-settings";
import { getCurrentUser } from "@/lib/user.server";

export const metadata: Metadata = {
  title: "Moje konto - Carvia",
  description: "Zarządzaj danymi konta i hasłem",
};

const MyProfilePage = async () => {
  const user = await getCurrentUser();

  if (!user) {
    redirect(LOGIN_WITH_EXPIRED_SESSION);
  }

  return (
    <main className="container mx-auto max-w-2xl px-4 py-8 text-left">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Moje konto</h1>
        <p className="mt-1 text-muted-foreground">
          Zarządzaj danymi profilu i ustawieniami bezpieczeństwa
        </p>
      </div>

      <AccountSettings user={user} />
    </main>
  );
};

export default MyProfilePage;
