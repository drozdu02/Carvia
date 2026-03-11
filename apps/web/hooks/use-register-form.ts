"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z
  .object({
    name: z.string().min(2),
    email: z.email(),
    password: z.string().min(8),
    repeatPassword: z.string().min(8),
    terms: z
      .boolean()
      .refine((v) => v, { message: "You need accept terms and conditions" }),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.repeatPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["password"],
        message: "Passwords must match",
      });
      ctx.addIssue({
        code: "custom",
        path: ["repeatPassword"],
        message: "Passwords must match",
      });
    }
  });

export const useRegisterForm = () => {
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

  const handleSubmit = form.handleSubmit((data) => {
    console.log(data);
  });

  return {
    handleSubmit,
    control: form.control,
    isSubmitting: form.formState.isSubmitting,
  };
};
