"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { resendOtp, verifyAccount } from "@/lib/auth";
import { useState } from "react";

const formSchema = z.object({
  email: z.email(),
  otp: z.string().length(6, "Wprowadź 6-cyfrowy kod"),
});

export const useVerifyAccountForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [resendMessage, setResendMessage] = useState<string | null>(null);
  const [isResending, setIsResending] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: searchParams.get("email") ?? "",
      otp: "",
    },
  });

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      await verifyAccount(data.email, data.otp);
      router.push(
        `/login?verified=1&email=${encodeURIComponent(data.email)}`,
      );
    } catch (error) {
      form.setError("root", {
        message:
          error instanceof Error ? error.message : "Weryfikacja nie powiodła się",
      });
    }
  });

  const handleResend = async () => {
    const email = form.getValues("email");
    if (!email) {
      form.setError("email", { message: "Podaj adres e-mail" });
      return;
    }

    setIsResending(true);
    setResendMessage(null);
    try {
      const result = await resendOtp(email);
      setResendMessage(result.message);
    } catch (error) {
      form.setError("root", {
        message:
          error instanceof Error ? error.message : "Nie udało się wysłać kodu ponownie",
      });
    } finally {
      setIsResending(false);
    }
  };

  return {
    handleSubmit,
    handleResend,
    control: form.control,
    isSubmitting: form.formState.isSubmitting,
    isResending,
    rootError: form.formState.errors.root?.message,
    resendMessage,
  };
};
