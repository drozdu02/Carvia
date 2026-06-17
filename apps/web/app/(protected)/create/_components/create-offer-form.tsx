"use client";

import {
  BodyType,
  brands,
  FuelType,
  Transmission,
  useCreateOffer,
} from "@/app/(protected)/create/_hooks/use-create-offer";
import { Controller } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@carvia/ui/field";
import { Input } from "@carvia/ui/input";
import { Button } from "@carvia/ui/button";
import { Required } from "@/components/required";
import { TextEditor } from "@/components/text-editor";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@carvia/ui/select";
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@carvia/ui/combobox";
import { DropzoneField } from "@/components/dropzone-field";

export const CreateOfferForm = () => {
  const { onSubmit, control, isSubmitting } = useCreateOffer();

  return (
    <form onSubmit={onSubmit} encType="multipart/form-data">
      <Controller
        name="images"
        control={control}
        render={({ field }) => <DropzoneField field={field} />}
      />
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
              required
              disabled={isSubmitting}
              id="title"
              aria-invalid={fieldState.invalid}
              placeholder="np. Audi RS3 400 KM"
              autoComplete="off"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <Controller
        name="description"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>
              Opis
              <Required />
            </FieldLabel>
            <TextEditor
              {...field}
              aria-invalid={fieldState.invalid}
              placeholder="np. Audi RS3 400 KM"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <Controller
        name="price"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="price">
              Cena
              <Required />
            </FieldLabel>
            <Input
              {...field}
              onChange={(event) => field.onChange(Number(event.target.value))}
              required
              disabled={isSubmitting}
              id="price"
              type="number"
              aria-invalid={fieldState.invalid}
              placeholder="12345"
              autoComplete="off"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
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
              required
              disabled={isSubmitting}
              id="location"
              type="text"
              aria-invalid={fieldState.invalid}
              placeholder="np. Wrocław"
              autoComplete="off"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <Controller
        name="category"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="category">
              Kategoria
              <Required />
            </FieldLabel>
            <Input
              {...field}
              required
              disabled={isSubmitting}
              id="category"
              type="text"
              aria-invalid={fieldState.invalid}
              autoComplete="off"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <Controller
        name="phoneNumber"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="phone-number">
              Numer telefonu
              <Required />
            </FieldLabel>
            <Input
              {...field}
              required
              disabled={isSubmitting}
              id="phone-number"
              type="text"
              aria-invalid={fieldState.invalid}
              placeholder="np. 500 600 700"
              autoComplete="off"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <p>Szczegóły pojazdu</p>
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
              items={brands}
              value={field.value}
              onValueChange={field.onChange}
              required
              disabled={isSubmitting}
            >
              <ComboboxInput disabled={isSubmitting} placeholder="Wybierz..." />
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
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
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
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <Controller
        name="carDetails.year"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="year">
              Rok produkcji
              <Required />
            </FieldLabel>
            <Input
              {...field}
              onChange={(event) => field.onChange(Number(event.target.value))}
              required
              disabled={isSubmitting}
              id="year"
              type="number"
              min={1885}
              max={new Date().getFullYear()}
              aria-invalid={fieldState.invalid}
              placeholder="2026"
              autoComplete="off"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <Controller
        name="carDetails.mileage"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="mileage">
              Przebieg
              <Required />
            </FieldLabel>
            <Input
              {...field}
              onChange={(event) => field.onChange(Number(event.target.value))}
              required
              disabled={isSubmitting}
              id="mileage"
              type="number"
              aria-invalid={fieldState.invalid}
              autoComplete="off"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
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
              value={field.value}
              onValueChange={field.onChange}
              required
              disabled={isSubmitting}
            >
              <SelectTrigger
                id="fuel-type"
                aria-invalid={fieldState.invalid}
                className="min-w-30"
              >
                <SelectValue placeholder="Wybierz" />
              </SelectTrigger>
              <SelectContent>
                <SelectSeparator />
                {Object.values(FuelType).map((fuel) => (
                  <SelectItem key={fuel} value={fuel}>
                    {fuel}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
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
              value={field.value}
              onValueChange={field.onChange}
              required
              disabled={isSubmitting}
            >
              <SelectTrigger
                id="transmission"
                aria-invalid={fieldState.invalid}
                className="min-w-30"
              >
                <SelectValue placeholder="Wybierz" />
              </SelectTrigger>
              <SelectContent>
                <SelectSeparator />
                {Object.values(Transmission).map((transmission) => (
                  <SelectItem key={transmission} value={transmission}>
                    {transmission}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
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
                <SelectValue placeholder="Wybierz" />
              </SelectTrigger>
              <SelectContent>
                <SelectSeparator />
                {Object.values(BodyType).map((fuel) => (
                  <SelectItem key={fuel} value={fuel}>
                    {fuel}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <Controller
        name="carDetails.engineSize"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="engine-size">
              Pojemność silnika
              <Required />
            </FieldLabel>
            <Input
              {...field}
              onChange={(event) => field.onChange(Number(event.target.value))}
              required
              disabled={isSubmitting}
              id="engine-size"
              type="number"
              aria-invalid={fieldState.invalid}
              autoComplete="off"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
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
            <Input
              {...field}
              onChange={(event) => field.onChange(Number(event.target.value))}
              required
              disabled={isSubmitting}
              id="power"
              type="number"
              aria-invalid={fieldState.invalid}
              autoComplete="off"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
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
              aria-invalid={fieldState.invalid}
              autoComplete="off"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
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
              aria-invalid={fieldState.invalid}
              autoComplete="off"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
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
              {...field}
              onChange={(event) => field.onChange(Number(event.target.value))}
              required
              disabled={isSubmitting}
              id="doors"
              type="number"
              aria-invalid={fieldState.invalid}
              placeholder="4"
              autoComplete="off"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <Button type="submit" disabled={isSubmitting}>
        Zapisz
      </Button>
    </form>
  );
};