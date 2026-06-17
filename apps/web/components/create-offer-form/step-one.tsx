import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@carvia/ui/card";
import { Car } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectSeparator, SelectTrigger, SelectValue } from "@carvia/ui/select";
import { Input } from "@carvia/ui/input";
import { Separator } from "@carvia/ui/separator";
import { Controller, useFormContext } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@carvia/ui/field";
import { Required } from "@/components/required";
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@carvia/ui/combobox";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@carvia/ui/input-group";
import { BodyType, BRANDS, FuelType, Transmission } from "@carvia/shared";
import {
  BODY_TYPE_LABELS,
  FUEL_TYPE_LABELS,
  TRANSMISSION_LABELS,
} from "@/lib/car-labels";
import { CarPredictionSection } from "@/components/create-offer-form/car-prediction-section";
import { EquipmentSelector } from "@/components/create-offer-form/equipment-selector";

const bodyTypeOptions = Object.values(BodyType).map((value) => ({
  value,
  label: BODY_TYPE_LABELS[value],
}));

const fuelTypeOptions = Object.values(FuelType).map((value) => ({
  value,
  label: FUEL_TYPE_LABELS[value],
}));

const transmissionOptions = Object.values(Transmission).map((value) => ({
  value,
  label: TRANSMISSION_LABELS[value],
}));

const currentYear = new Date().getFullYear();
const years = Array.from(
  { length: currentYear - 1900 + 1 },
  (_, i) => 1900 + i,
);
const yearItems = years.map(String).sort((a, b) => Number(b) - Number(a));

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
        <CarPredictionSection />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Controller
              name="carDetails.brand"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="brand">
                    Marka
                    <Required />
                  </FieldLabel>
                  <Combobox
                    items={BRANDS.sort()}
                    value={field.value ?? ""}
                    onValueChange={(value) => field.onChange(value ?? "")}
                    required
                    disabled={isSubmitting}
                  >
                    <ComboboxInput
                      disabled={isSubmitting}
                      placeholder="Wybierz markę..."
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
                    placeholder="np. A4 Avant"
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
                    Rok produkcji
                    <Required />
                  </FieldLabel>
                  <Combobox
                    items={yearItems}
                    value={
                      field.value != null ? String(field.value) : ""
                    }
                    onValueChange={(value) =>
                      field.onChange(
                        value === "" ? undefined : Number(value),
                      )
                    }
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
                    Przebieg
                    <Required />
                  </FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      id="mileage"
                      type="number"
                      value={field.value ?? ""}
                      onChange={(event) =>
                        field.onChange(
                          event.target.value === ""
                            ? undefined
                            : Number(event.target.value),
                        )
                      }
                      required
                      disabled={isSubmitting}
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
                    placeholder="np. 1HGCM82633A004352"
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
                    Typ nadwozia
                    <Required />
                  </FieldLabel>
                <Select
                  name={field.name}
                  value={field.value ?? ""}
                  onValueChange={(value) =>
                    field.onChange(value === "" ? undefined : value)
                  }
                  required
                  disabled={isSubmitting}
                >
                  <SelectTrigger
                    id="body-type"
                      aria-invalid={fieldState.invalid}
                      className="min-w-30"
                    >
                      <SelectValue placeholder="Wybierz" />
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
                    Liczba drzwi
                    <Required />
                  </FieldLabel>
                  <Input
                    id="doors"
                    type="number"
                    value={field.value ?? ""}
                    onChange={(event) =>
                      field.onChange(
                        event.target.value === ""
                          ? undefined
                          : Number(event.target.value),
                      )
                    }
                    required
                    disabled={isSubmitting}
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
          <Controller
            name="carDetails.fuelType"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="fuel-type">
                  Rodzaj paliwa
                  <Required />
                </FieldLabel>
                <Select
                  name={field.name}
                  value={field.value ?? ""}
                  onValueChange={(value) =>
                    field.onChange(value === "" ? undefined : value)
                  }
                  required
                  disabled={isSubmitting}
                >
                  <SelectTrigger
                    id="fuel-type"
                    aria-invalid={fieldState.invalid}
                  >
                    <SelectValue placeholder="Wybierz" />
                  </SelectTrigger>
                  <SelectContent>
                    {fuelTypeOptions.map((option) => (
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
            name="carDetails.transmission"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="transmission">
                  Skrzynia biegów
                  <Required />
                </FieldLabel>
                <Select
                  name={field.name}
                  value={field.value ?? ""}
                  onValueChange={(value) =>
                    field.onChange(value === "" ? undefined : value)
                  }
                  required
                  disabled={isSubmitting}
                >
                  <SelectTrigger
                    id="transmission"
                    aria-invalid={fieldState.invalid}
                  >
                    <SelectValue placeholder="Wybierz" />
                  </SelectTrigger>
                  <SelectContent>
                    {transmissionOptions.map((option) => (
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
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Controller
            name="carDetails.engineSize"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="engine-size">
                  Pojemność silnika
                  <Required />
                </FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="engine-size"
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
                    <InputGroupText>cm³</InputGroupText>
                  </InputGroupAddon>
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="carDetails.power"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="power">
                  Moc
                  <Required />
                </FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="power"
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
                    <InputGroupText>KM</InputGroupText>
                  </InputGroupAddon>
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <div className="space-y-2">
            <Controller
              name="carDetails.color"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="color">
                    Kolor
                    <Required />
                  </FieldLabel>
                  <Input
                    {...field}
                    required
                    disabled={isSubmitting}
                    id="color"
                    type="text"
                    placeholder="np. czarny metalik"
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

        <Separator />

        <EquipmentSelector />
      </CardContent>
    </Card>
  );
};