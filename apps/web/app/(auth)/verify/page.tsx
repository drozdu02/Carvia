import { VerifyAccountForm } from "@/components/verify-account-form";
import { Suspense } from "react";

const VerifyPage = () => {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Suspense fallback={null}>
          <VerifyAccountForm />
        </Suspense>
      </div>
    </div>
  );
};

export default VerifyPage;
