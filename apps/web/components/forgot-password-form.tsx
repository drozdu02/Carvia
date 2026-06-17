"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@carvia/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@carvia/ui/field";
import { Input } from "@carvia/ui/input";
import { Button } from "@carvia/ui/button";
import { Required } from "@/components/required";
import { Controller } from "react-hook-form";
import { ComponentProps } from "react";
import Link from "next/link";
import { useForgotPasswordForm } from "@/hooks/use-forgot-password-form";
import { Spinner } from "@carvia/ui/spinner";

export const ForgotPasswordForm = ({
  ...props
}: ComponentProps<typeof Card>) => {
  const { handleSubmit, control, isSubmitting } = useForgotPasswordForm();

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Resetuj hasło</CardTitle>
        <CardDescription>
          Podaj swój adres e-mail, a wyślemy instrukcje resetowania hasła.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="email">
                    Adres e-mail
                    <Required />
                  </FieldLabel>
                  <Input
                    {...field}
                    id="email"
                    type="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="jan.kowalski@example.com"
                    autoComplete="email"
                    required
                    disabled={isSubmitting}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <FieldGroup>
              <Field>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && <Spinner />}
                  Wyślij link resetujący
                </Button>
                <FieldDescription className="px-6 text-center">
                  <Link href="/login">Wróć do logowania</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
};
