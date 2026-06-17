"use client";

import { useSearchParams } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@carvia/ui/card";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@carvia/ui/field";
import { Input } from "@carvia/ui/input";
import { Button } from "@carvia/ui/button";
import { Required } from "@/components/required";
import { Controller } from "react-hook-form";
import { PasswordInput } from "@/components/password-input";
import { ComponentProps } from "react";
import { useLoginForm } from "@/hooks/use-login-form";
import Link from "next/link";
import { Spinner } from "@carvia/ui/spinner";

export const SignInForm = ({ ...props }: ComponentProps<typeof Card>) => {
  const searchParams = useSearchParams();
  const { handleSubmit, control, isSubmitting, rootError } = useLoginForm();
  const isVerified = searchParams.get("verified") === "1";
  const isSessionExpired = searchParams.get("session") === "expired";

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Zaloguj się</CardTitle>
        <CardDescription>
          Wprowadź dane logowania, aby przejść do swojego konta.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            {isSessionExpired && (
              <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
                Twoja sesja wygasła. Zaloguj się ponownie, aby kontynuować.
              </p>
            )}
            {isVerified && (
              <p className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">
                Konto zostało zweryfikowane. Możesz się teraz zalogować.
              </p>
            )}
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
              name="password"
              control={control}
              render={({ field, fieldState }) => (
                <Field>
                  <div className="flex items-center justify-between">
                    <FieldLabel htmlFor="password">
                      Hasło
                      <Required />
                    </FieldLabel>
                    <Link
                      href="/forgot-password"
                      className="text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
                    >
                      Nie pamiętasz hasła?
                    </Link>
                  </div>

                  <PasswordInput
                    {...field}
                    id="password"
                    aria-invalid={fieldState.invalid}
                    placeholder="************"
                    autoComplete="current-password"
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
                {rootError && (
                  <FieldError errors={[{ message: rootError }]} />
                )}
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && <Spinner />}
                  Zaloguj się
                </Button>
                <FieldDescription className="px-6 text-center">
                  Nie masz konta?{" "}
                  <Link href="/register">Załóż konto</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
};
