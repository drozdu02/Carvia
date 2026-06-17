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
  FieldLegend,
  FieldSet,
} from "@carvia/ui/field";
import { Input } from "@carvia/ui/input";
import { Button } from "@carvia/ui/button";
import { Required } from "@/components/required";
import { useRegisterForm } from "@/hooks/use-register-form";
import { Checkbox } from "@carvia/ui/checkbox";
import { Controller } from "react-hook-form";
import Link from "next/link";
import { PasswordInput } from "@/components/password-input";
import { Spinner } from "@carvia/ui/spinner";
import { ComponentProps } from "react";

export const SignupForm = ({ ...props }: ComponentProps<typeof Card>) => {
  const { handleSubmit, control, isSubmitting, rootError } = useRegisterForm();

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Załóż konto</CardTitle>
        <CardDescription>
          Wypełnij poniższe dane, aby utworzyć konto w Carvia.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <Controller
              name="name"
              control={control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="name">
                    Imię i nazwisko
                    <Required />
                  </FieldLabel>
                  <Input
                    {...field}
                    id="name"
                    aria-invalid={fieldState.invalid}
                    placeholder="Jan Kowalski"
                    autoComplete="name"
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
                  <FieldLabel htmlFor="password">
                    Hasło
                    <Required />
                  </FieldLabel>
                  <PasswordInput
                    {...field}
                    id="password"
                    aria-invalid={fieldState.invalid}
                    placeholder="************"
                    autoComplete="new-password"
                    required
                    disabled={isSubmitting}
                  />
                  <FieldDescription>
                    Hasło musi mieć co najmniej 8 znaków.
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="repeatPassword"
              control={control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="repeat-password">
                    Potwierdź hasło
                    <Required />
                  </FieldLabel>
                  <PasswordInput
                    {...field}
                    id="repeat-password"
                    aria-invalid={fieldState.invalid}
                    placeholder="************"
                    autoComplete="new-password"
                    required
                    disabled={isSubmitting}
                  />
                  <FieldDescription>
                    Wprowadź hasło ponownie.
                  </FieldDescription>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="terms"
              control={control}
              render={({ field, fieldState }) => (
                <div>
                  <FieldSet data-invalid={fieldState.invalid}>
                    <FieldLegend variant="label">
                      Regulamin
                    </FieldLegend>
                    <FieldGroup data-slot="terms">
                      <Field
                        orientation="horizontal"
                        data-invalid={fieldState.invalid}
                      >
                        <Checkbox
                          aria-invalid={fieldState.invalid}
                          id="terms"
                          name={field.name}
                          checked={field.value}
                          onCheckedChange={(checked) =>
                            field.onChange(checked === true)
                          }
                          required
                          disabled={isSubmitting}
                        />
                        <FieldLabel
                          aria-invalid={fieldState.invalid}
                          htmlFor="terms"
                          className="font-normal"
                        >
                          Akceptuję{" "}
                          <Link
                            href="#"
                            className="font-bold underline underline-offset-2"
                          >
                            regulamin
                          </Link>
                        </FieldLabel>
                      </Field>
                    </FieldGroup>
                  </FieldSet>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </div>
              )}
            />
            <FieldGroup>
              <Field>
                {rootError && (
                  <FieldError errors={[{ message: rootError }]} />
                )}
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && <Spinner />}
                  Utwórz konto
                </Button>
                <FieldDescription className="px-6 text-center">
                  Masz już konto?{" "}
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
