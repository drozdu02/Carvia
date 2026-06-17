import Link from "next/link";
import { buttonVariants } from "@carvia/ui/button";

const UnauthorizedPage = () => {
  return (
    <main className="container mx-auto flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <h1 className="text-2xl font-bold">Brak dostępu</h1>
      <p className="text-muted-foreground">
        Zaloguj się, aby uzyskać dostęp do tej strony.
      </p>
      <Link href="/login" className={buttonVariants()}>
        Zaloguj się
      </Link>
    </main>
  );
};

export default UnauthorizedPage;
