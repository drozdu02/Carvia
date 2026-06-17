"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { env } from "@/env";

const formSchema = z.object({
  email: z.email("Podaj prawidłowy adres e-mail"),
});

export const useForgotPasswordForm = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      const res = await fetch(
        `${env.NEXT_PUBLIC_API_URL}/user/forgot-password`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: data.email }),
        },
      );
    } catch (error) {
      console.error("Forgot password error:", error);
    }
  });

  return {
    handleSubmit,
    control: form.control,
    isSubmitting: form.formState.isSubmitting,
  };
};
