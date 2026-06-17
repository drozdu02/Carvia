"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { isVerificationRequired, login } from "@/lib/auth";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  email: z.email("Podaj prawidłowy adres e-mail"),
  password: z.string().min(1, "Podaj hasło"),
});

export const useLoginForm = () => {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      const result = await login(data.email, data.password);

      if (isVerificationRequired(result)) {
        router.push(`/verify?email=${encodeURIComponent(result.email)}`);
        return;
      }

      router.push("/");
      router.refresh();
    } catch (error) {
      form.setError("root", {
        message: error instanceof Error ? error.message : "Logowanie nie powiodło się",
      });
    }
  });

  return {
    handleSubmit,
    control: form.control,
    isSubmitting: form.formState.isSubmitting,
    rootError: form.formState.errors.root?.message,
  };
};
