import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@carvia/ui/card";
import { FileText } from "lucide-react";
import { Input } from "@carvia/ui/input";
import { Controller, useFormContext } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@carvia/ui/field";
import { Required } from "@/components/required";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@carvia/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@carvia/ui/select";
import { TextEditor } from "@/components/text-editor";

const categoryOptions = [
  { value: "osobowe", label: "Samochody osobowe" },
  { value: "dostawcze", label: "Samochody dostawcze" },
  { value: "suv", label: "SUV / crossover" },
  { value: "sportowe", label: "Samochody sportowe" },
  { value: "klasyki", label: "Klasyki" },
  { value: "inne", label: "Inne" },
];

export const StepTwo = () => {
  const {
    control,
    formState: { isSubmitting },
  } = useFormContext();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Szczegóły ogłoszenia
        </CardTitle>
        <CardDescription>
          Uzupełnij informacje widoczne w ogłoszeniu
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Controller
          name="title"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="title">
                Tytuł ogłoszenia
                <Required />
              </FieldLabel>
              <Input
                {...field}
                id="title"
                placeholder="np. Audi RS3 400 KM, pierwszy właściciel"
                aria-invalid={fieldState.invalid}
                disabled={isSubmitting}
                required
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />

        <Controller
          name="description"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="description">
                Opis
                <Required />
              </FieldLabel>
              <TextEditor
                content={field.value}
                onChange={field.onChange}
                placeholder="Opisz stan pojazdu, historię serwisową i wyposażenie..."
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Controller
            name="price"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="price">
                  Cena
                  <Required />
                </FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="price"
                    type="number"
                    value={field.value ?? ""}
                    onChange={(e) =>
                      field.onChange(
                        e.target.value === ""
                          ? undefined
                          : Number(e.target.value),
                      )
                    }
                    aria-invalid={fieldState.invalid}
                    disabled={isSubmitting}
                    required
                  />
                  <InputGroupAddon align="inline-end">
                    <InputGroupText>PLN</InputGroupText>
                  </InputGroupAddon>
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="location"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="location">
                  Lokalizacja
                  <Required />
                </FieldLabel>
                <Input
                  {...field}
                  id="location"
                  placeholder="np. Wrocław"
                  aria-invalid={fieldState.invalid}
                  disabled={isSubmitting}
                  required
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Controller
            name="category"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="category">
                  Kategoria
                  <Required />
                </FieldLabel>
                <Select
                  name={field.name}
                  value={field.value ?? ""}
                  onValueChange={(value) => field.onChange(value ?? "")}
                  disabled={isSubmitting}
                  required
                >
                  <SelectTrigger
                    id="category"
                    aria-invalid={fieldState.invalid}
                  >
                    <SelectValue placeholder="Wybierz kategorię" />
                  </SelectTrigger>
                  <SelectContent>
                    {categoryOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="phoneNumber"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="phoneNumber">
                  Numer telefonu
                  <Required />
                </FieldLabel>
                <Input
                  {...field}
                  id="phoneNumber"
                  type="tel"
                  placeholder="np. 500 600 700"
                  aria-invalid={fieldState.invalid}
                  disabled={isSubmitting}
                  required
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>
      </CardContent>
    </Card>
  );
};
