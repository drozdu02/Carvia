import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/user.server";
import { LOGIN_WITH_EXPIRED_SESSION } from "@/lib/session";

interface ProtectedLayoutProps {
  children: ReactNode;
}

const ProtectedLayout = async ({ children }: ProtectedLayoutProps) => {
  const user = await getCurrentUser();

  if (!user) {
    redirect(LOGIN_WITH_EXPIRED_SESSION);
  }

  return <>{children}</>;
};

export default ProtectedLayout;
