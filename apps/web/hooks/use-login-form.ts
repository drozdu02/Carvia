"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { login } from "@/lib/auth";

const formSchema = z.object({
  email: z.email(),
  password: z.string(),
  rememberMe: z.boolean(),
});

export const useLoginForm = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const handleSubmit = form.handleSubmit(async (data) => {
    console.log(data);
    const { email, password, rememberMe } = data;
    new Promise((resolve) => setTimeout(resolve, 100000));

    await login(email, password, rememberMe);
  });

  return {
    handleSubmit,
    control: form.control,
    isSubmitting: form.formState.isSubmitting,
  };
};
