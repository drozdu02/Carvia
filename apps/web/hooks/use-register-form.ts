"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { register } from "@/lib/auth";

const formSchema = z
  .object({
    name: z
      .string()
      .min(2, "Imię i nazwisko musi mieć co najmniej 2 znaki"),
    email: z.email("Podaj prawidłowy adres e-mail"),
    password: z.string().min(8, "Hasło musi mieć co najmniej 8 znaków"),
    repeatPassword: z.string().min(8, "Potwierdź hasło"),
    terms: z.boolean().refine((v) => v, {
      message: "Musisz zaakceptować regulamin",
    }),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.repeatPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["password"],
        message: "Hasła muszą być takie same",
      });
      ctx.addIssue({
        code: "custom",
        path: ["repeatPassword"],
        message: "Hasła muszą być takie same",
      });
    }
  });

export const useRegisterForm = () => {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      repeatPassword: "",
      terms: false,
    },
  });

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      await register(data.name, data.email, data.password);
      router.push(`/verify?email=${encodeURIComponent(data.email)}`);
    } catch (error) {
      form.setError("root", {
        message:
          error instanceof Error ? error.message : "Rejestracja nie powiodła się",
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
