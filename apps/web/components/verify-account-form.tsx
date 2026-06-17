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
import Link from "next/link";
import { Spinner } from "@carvia/ui/spinner";
import { ComponentProps } from "react";
import { useVerifyAccountForm } from "@/hooks/use-verify-account-form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@carvia/ui/input-otp";

export const VerifyAccountForm = ({
  ...props
}: ComponentProps<typeof Card>) => {
  const {
    handleSubmit,
    handleResend,
    control,
    isSubmitting,
    isResending,
    rootError,
    resendMessage,
  } = useVerifyAccountForm();

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Zweryfikuj konto</CardTitle>
        <CardDescription>
          Wprowadź 6-cyfrowy kod wysłany na Twój adres e-mail.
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
            <Controller
              name="otp"
              control={control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="otp">
                    Kod weryfikacyjny
                    <Required />
                  </FieldLabel>
                  <InputOTP
                    id="otp"
                    maxLength={6}
                    value={field.value}
                    onChange={field.onChange}
                    disabled={isSubmitting}
                    aria-invalid={fieldState.invalid}
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            {rootError && <FieldError errors={[{ message: rootError }]} />}
            {resendMessage && (
              <FieldDescription>{resendMessage}</FieldDescription>
            )}
            <FieldGroup>
              <Field>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && <Spinner />}
                  Zweryfikuj konto
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={isSubmitting || isResending}
                  onClick={handleResend}
                >
                  {isResending && <Spinner />}
                  Wyślij kod ponownie
                </Button>
                <FieldDescription className="px-6 text-center">
                  Konto już zweryfikowane?{" "}
                  <Link href="/login">Zaloguj się</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
};
