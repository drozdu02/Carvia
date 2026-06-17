import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@carvia/ui/card";
import { ImageIcon } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@carvia/ui/field";
import { Required } from "@/components/required";
import { DropzoneField } from "@/components/dropzone-field";

export const StepThree = () => {
  const {
    control,
    formState: { isSubmitting, errors },
  } = useFormContext();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ImageIcon className="h-5 w-5" />
          Zdjęcia
        </CardTitle>
        <CardDescription>
          Dodaj zdjęcia pojazdu (maksymalnie 10)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Controller
          name="images"
          control={control}
          render={({ field }) => (
            <Field data-invalid={!!errors.images}>
              <FieldLabel>
                Zdjęcia ogłoszenia
                <Required />
              </FieldLabel>
              <DropzoneField field={field} />
              {errors.images && (
                <FieldError errors={[errors.images]} />
              )}
            </Field>
          )}
        />
      </CardContent>
    </Card>
  );
};
