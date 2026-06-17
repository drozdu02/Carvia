import Link from "next/link";
import { buttonVariants } from "@carvia/ui/button";

const NotFoundPage = () => {
  return (
    <main className="container mx-auto flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <h1 className="text-2xl font-bold">Nie znaleziono strony</h1>
      <p className="text-muted-foreground">
        Strona, której szukasz, nie istnieje lub została przeniesiona.
      </p>
      <Link href="/" className={buttonVariants()}>
        Wróć na stronę główną
      </Link>
    </main>
  );
};

export default NotFoundPage;
