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
  const { handleSubmit, control, isSubmitting } = useRegisterForm();

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your information below to create your account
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
                    Full Name
                    <Required />
                  </FieldLabel>
                  <Input
                    {...field}
                    id="name"
                    aria-invalid={fieldState.invalid}
                    placeholder="John Doe"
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
                    Address email
                    <Required />
                  </FieldLabel>
                  <Input
                    {...field}
                    id="email"
                    type="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="john.doe@example.com"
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
                    Password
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
                    Must be at least 8 characters long.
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
                    Confirm Password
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
                    Please confirm your password.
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
                      Terms and Conditions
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
                          onCheckedChange={field.onChange}
                          required
                          disabled={isSubmitting}
                        />
                        <FieldLabel
                          aria-invalid={fieldState.invalid}
                          htmlFor="terms"
                          className="font-normal"
                        >
                          Accept
                          <Link
                            href="#"
                            className="font-bold underline underline-offset-2"
                          >
                            Terms and Conditions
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
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && <Spinner />}
                  Create Account
                </Button>
                <FieldDescription className="px-6 text-center">
                  Already have an account? <a href="/login">Sign in</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
};
