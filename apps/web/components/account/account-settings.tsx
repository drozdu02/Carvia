"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { Button, buttonVariants } from "@carvia/ui/button";
import { Badge } from "@carvia/ui/badge";
import { Spinner } from "@carvia/ui/spinner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@carvia/ui/alert-dialog";
import { PasswordInput } from "@/components/password-input";
import { Required } from "@/components/required";
import { logout, resendOtp } from "@/lib/auth";
import {
  deleteCurrentUser,
  requestPasswordReset,
  updateCurrentUser,
  UserProfile,
} from "@/lib/user";

const profileSchema = z.object({
  name: z.string().min(2, "Imię musi mieć co najmniej 2 znaki"),
  email: z.email("Podaj poprawny adres e-mail"),
});

const passwordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Hasło musi mieć co najmniej 8 znaków")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Hasło musi zawierać małą i wielką literę, cyfrę oraz znak specjalny",
      ),
    confirmPassword: z.string().min(8, "Potwierdź hasło"),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Hasła muszą być takie same",
      });
    }
  });

interface AccountSettingsProps {
  user: UserProfile;
}

export const AccountSettings = ({ user }: AccountSettingsProps) => {
  const router = useRouter();
  const [profileMessage, setProfileMessage] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [passwordMessage, setPasswordMessage] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [securityMessage, setSecurityMessage] = useState<string | null>(null);
  const [securityError, setSecurityError] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const profileForm = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user.name,
      email: user.email,
    },
  });

  const passwordForm = useForm<z.infer<typeof passwordSchema>>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onProfileSubmit = profileForm.handleSubmit(async (data) => {
    setProfileMessage(null);
    setProfileError(null);

    try {
      await updateCurrentUser(data);
      setProfileMessage("Dane konta zostały zaktualizowane.");
      router.refresh();
    } catch (error) {
      setProfileError(
        error instanceof Error ? error.message : "Nie udało się zapisać zmian",
      );
    }
  });

  const onPasswordSubmit = passwordForm.handleSubmit(async (data) => {
    setPasswordMessage(null);
    setPasswordError(null);

    try {
      await updateCurrentUser({ password: data.password });
      passwordForm.reset();
      setPasswordMessage("Hasło zostało zmienione.");
    } catch (error) {
      setPasswordError(
        error instanceof Error ? error.message : "Nie udało się zmienić hasła",
      );
    }
  });

  const handleResendOtp = async () => {
    setSecurityMessage(null);
    setSecurityError(null);

    try {
      const result = await resendOtp(user.email);
      setSecurityMessage(result.message);
    } catch (error) {
      setSecurityError(
        error instanceof Error
          ? error.message
          : "Nie udało się wysłać kodu weryfikacyjnego",
      );
    }
  };

  const handlePasswordResetEmail = async () => {
    setSecurityMessage(null);
    setSecurityError(null);

    try {
      const result = await requestPasswordReset(user.email);
      setSecurityMessage(result.message);
    } catch (error) {
      setSecurityError(
        error instanceof Error
          ? error.message
          : "Nie udało się wysłać linku resetującego",
      );
    }
  };

  const handleDeleteAccount = async () => {
    setDeleteError(null);
    setIsDeleting(true);

    try {
      await deleteCurrentUser();
      await logout();
      router.push("/");
      router.refresh();
    } catch (error) {
      setDeleteError(
        error instanceof Error ? error.message : "Nie udało się usunąć konta",
      );
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle>Dane konta</CardTitle>
              <CardDescription>
                Zarządzaj podstawowymi informacjami o swoim koncie
              </CardDescription>
            </div>
            <Badge
              variant={user.accountStatus === "verified" ? "secondary" : "outline"}
              className={
                user.accountStatus === "verified"
                  ? "bg-green-100 text-green-700"
                  : undefined
              }
            >
              {user.accountStatus === "verified"
                ? "Zweryfikowane"
                : "Niezweryfikowane"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={onProfileSubmit}>
            <FieldGroup>
              <Controller
                name="name"
                control={profileForm.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="account-name">
                      Imię i nazwisko
                      <Required />
                    </FieldLabel>
                    <Input
                      {...field}
                      id="account-name"
                      autoComplete="name"
                      disabled={profileForm.formState.isSubmitting}
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="email"
                control={profileForm.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="account-email">
                      Adres e-mail
                      <Required />
                    </FieldLabel>
                    <Input
                      {...field}
                      id="account-email"
                      type="email"
                      autoComplete="email"
                      disabled={profileForm.formState.isSubmitting}
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              {profileError && (
                <p className="text-sm text-destructive">{profileError}</p>
              )}
              {profileMessage && (
                <p className="text-sm text-green-600">{profileMessage}</p>
              )}
              <Button
                type="submit"
                disabled={profileForm.formState.isSubmitting}
              >
                {profileForm.formState.isSubmitting && <Spinner />}
                Zapisz zmiany
              </Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Zmiana hasła</CardTitle>
          <CardDescription>
            Ustaw nowe hasło do swojego konta
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onPasswordSubmit}>
            <FieldGroup>
              <Controller
                name="password"
                control={passwordForm.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="new-password">
                      Nowe hasło
                      <Required />
                    </FieldLabel>
                    <PasswordInput
                      {...field}
                      id="new-password"
                      autoComplete="new-password"
                      disabled={passwordForm.formState.isSubmitting}
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="confirmPassword"
                control={passwordForm.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="confirm-password">
                      Potwierdź hasło
                      <Required />
                    </FieldLabel>
                    <PasswordInput
                      {...field}
                      id="confirm-password"
                      autoComplete="new-password"
                      disabled={passwordForm.formState.isSubmitting}
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              {passwordError && (
                <p className="text-sm text-destructive">{passwordError}</p>
              )}
              {passwordMessage && (
                <p className="text-sm text-green-600">{passwordMessage}</p>
              )}
              <Button
                type="submit"
                disabled={passwordForm.formState.isSubmitting}
              >
                {passwordForm.formState.isSubmitting && <Spinner />}
                Zmień hasło
              </Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Bezpieczeństwo</CardTitle>
          <CardDescription>
            Weryfikacja konta i odzyskiwanie dostępu
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {user.accountStatus === "unverified" && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
              <p className="text-sm text-amber-900">
                Twoje konto nie zostało jeszcze zweryfikowane. Wprowadź kod OTP
                wysłany na e-mail lub wyślij go ponownie.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={handleResendOtp}>
                  Wyślij kod ponownie
                </Button>
                <Link
                  href={`/verify?email=${encodeURIComponent(user.email)}`}
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  Przejdź do weryfikacji
                </Link>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              Możesz też poprosić o link do zresetowania hasła na swój adres
              e-mail.
            </p>
            <Button variant="outline" onClick={handlePasswordResetEmail}>
              Wyślij link resetujący hasło
            </Button>
          </div>

          {securityError && (
            <p className="text-sm text-destructive">{securityError}</p>
          )}
          {securityMessage && (
            <p className="text-sm text-green-600">{securityMessage}</p>
          )}
        </CardContent>
      </Card>

      <Card className="border-destructive/30">
        <CardHeader>
          <CardTitle className="text-destructive">Strefa niebezpieczna</CardTitle>
          <CardDescription>
            Usunięcie konta jest nieodwracalne i usunie wszystkie powiązane
            dane.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {deleteError && (
            <p className="text-sm text-destructive">{deleteError}</p>
          )}
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="destructive" />}>
              Usuń konto
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Czy na pewno chcesz usunąć konto?</AlertDialogTitle>
                <AlertDialogDescription>
                  Ta operacja jest trwała. Stracisz dostęp do konta i swoich
                  ogłoszeń.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Anuluj</AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={handleDeleteAccount}
                  disabled={isDeleting}
                >
                  {isDeleting && <Spinner />}
                  Usuń konto
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  );
};
