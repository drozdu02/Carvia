"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
  email: z.email(),
});

export const useForgotPasswordForm = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  const handleSubmit = form.handleSubmit((data) => {
    console.log(data);
  });

  return {
    handleSubmit,
    control: form.control,
    isSubmitting: form.formState.isSubmitting,
  };
};
