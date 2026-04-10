import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@carvia/ui/card";
import { Car } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectSeparator, SelectTrigger, SelectValue } from "@carvia/ui/select";
import { Input } from "@carvia/ui/input";
import { Separator } from "@carvia/ui/separator";
import { BodyType } from "@/app/[slug]/page";
import { brands } from "@/app/(protected)/create/_hooks/use-create-offer";
import { Controller, useFormContext } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@carvia/ui/field";
import { Required } from "@/components/required";
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@carvia/ui/combobox";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@carvia/ui/input-group";

const bodyTypeOptions = Object.values(BodyType).map((v) => ({
  value: v,
  label: v.charAt(0).toUpperCase() + v.slice(1),
}));

const currentYear = new Date().getFullYear();
const years = Array.from(
  { length: currentYear - 1900 + 1 },
  (_, i) => 1900 + i,
);

export const StepOne = () => {
  const {
    control,
    formState: { isSubmitting },
  } = useFormContext();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Car className="h-5 w-5" />
          Podstawowe informacje
        </CardTitle>
        <CardDescription>Wprowadź podstawowe dane pojazdu</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Controller
              name="carDetails.brand"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="brand">
                    Brand
                    <Required />
                  </FieldLabel>
                  <Combobox
                    items={brands.sort()}
                    value={field.value}
                    onValueChange={field.onChange}
                    required
                    disabled={isSubmitting}
                  >
                    <ComboboxInput
                      disabled={isSubmitting}
                      placeholder="Select..."
                    />
                    <ComboboxContent>
                      <ComboboxList>
                        {(item) => (
                          <ComboboxItem key={item} value={item}>
                            {item}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
          <div className="space-y-2">
            <Controller
              name="carDetails.model"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="model">
                    Model
                    <Required />
                  </FieldLabel>
                  <Input
                    {...field}
                    required
                    disabled={isSubmitting}
                    id="model"
                    type="text"
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
        </div>

        {/*<div className="grid gap-4 sm:grid-cols-2">*/}
        {/*  <div className="space-y-2">*/}
        {/*    <Label htmlFor="version">Wersja</Label>*/}
        {/*    <Input id="version" placeholder="np. 2.0 TDI, Sport Line" />*/}
        {/*  </div>*/}
        {/*  <div className="space-y-2">*/}
        {/*    <Label htmlFor="generation">Generacja</Label>*/}
        {/*    <Input id="generation" placeholder="np. B8, VII, X3" />*/}
        {/*  </div>*/}
        {/*</div>*/}

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Controller
              name="carDetails.year"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="year">
                    Production year
                    <Required />
                  </FieldLabel>
                  <Combobox
                    items={years.sort()}
                    value={field.value}
                    onValueChange={field.onChange}
                    required
                    disabled={isSubmitting}
                  >
                    <ComboboxInput
                      disabled={isSubmitting}
                      placeholder={currentYear.toString()}
                    />
                    <ComboboxContent>
                      <ComboboxList>
                        {(item) => (
                          <ComboboxItem key={item} value={item}>
                            {item}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
          <div className="space-y-2">
            <Controller
              name="carDetails.mileage"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="mileage">
                    Mileage
                    <Required />
                  </FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      onChange={(event) =>
                        field.onChange(Number(event.target.value))
                      }
                      required
                      disabled={isSubmitting}
                      id="mileage"
                      type="number"
                      aria-invalid={fieldState.invalid}
                      autoComplete="off"
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupText>km</InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
          <div className="space-y-2">
            <Controller
              name="carDetails.vin"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="vin">
                    VIN
                    <Required />
                  </FieldLabel>
                  <Input
                    {...field}
                    required
                    disabled={isSubmitting}
                    id="vin"
                    type="text"
                    placeholder="e.g. 1HGCM82633XXXXXXX"
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    maxLength={17}
                    minLength={17}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
        </div>

        <Separator />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Controller
              name="carDetails.bodyType"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="body-type">
                    Body type
                    <Required />
                  </FieldLabel>
                  <Select
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                    required
                    disabled={isSubmitting}
                  >
                    <SelectTrigger
                      id="body-type"
                      aria-invalid={fieldState.invalid}
                      className="min-w-30"
                    >
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectSeparator />
                      {bodyTypeOptions.map((body) => (
                        <SelectItem key={body.value} value={body.value}>
                          {body.label}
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
          </div>
          <div className="space-y-2">
            <Controller
              name="carDetails.doors"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="doors">
                    Doors
                    <Required />
                  </FieldLabel>
                  <Input
                    {...field}
                    onChange={(event) =>
                      field.onChange(Number(event.target.value))
                    }
                    required
                    disabled={isSubmitting}
                    id="doors"
                    type="number"
                    aria-invalid={fieldState.invalid}
                    placeholder="4"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {/*<div className="space-y-2">*/}
          {/*  <Label htmlFor="seats">Liczba miejsc</Label>*/}
          {/*  <Select>*/}
          {/*    <SelectTrigger id="seats">*/}
          {/*      <SelectValue placeholder="Wybierz" />*/}
          {/*    </SelectTrigger>*/}
          {/*    <SelectContent>*/}
          {/*      {[2, 4, 5, 6, 7, 8, 9].map((num) => (*/}
          {/*        <SelectItem key={num} value={num.toString()}>*/}
          {/*          {num}*/}
          {/*        </SelectItem>*/}
          {/*      ))}*/}
          {/*    </SelectContent>*/}
          {/*  </Select>*/}
          {/*</div>*/}
          <div className="space-y-2">
            <Controller
              name="carDetails.color"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="color">
                    Color
                    <Required />
                  </FieldLabel>
                  <Input
                    {...field}
                    required
                    disabled={isSubmitting}
                    id="color"
                    type="text"
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};