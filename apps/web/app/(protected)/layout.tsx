import {ReactNode} from "react";
import {UserNavMenu} from "@/components/user-nav-menu";

interface ProtectedLayoutProps {
  children: ReactNode;
}

const ProtectedLayout = async ({ children }: ProtectedLayoutProps) => {
  // const user = await getProfile();
  //
  // if (!user) {
  //   unauthorized();
  // }

  return (
    <>
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="container mx-auto flex h-14 items-center gap-4 px-4">
          <div className="ml-auto">
            <UserNavMenu user={{ email: "john@example.com" }} />
          </div>
        </div>
      </header>
      {children}
    </>
  );
};

export default ProtectedLayout;