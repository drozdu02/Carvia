"use client";

import { CarEquipment, EQUIPMENT_CATEGORIES } from "@carvia/shared";
import { Checkbox } from "@carvia/ui/checkbox";
import { Field, FieldDescription, FieldLabel } from "@carvia/ui/field";
import { Controller, useFormContext } from "react-hook-form";

export const EquipmentSelector = () => {
  const {
    control,
    formState: { isSubmitting },
  } = useFormContext();

  return (
    <Controller
      name="carDetails.equipment"
      control={control}
      render={({ field }) => {
        const selected = (field.value ?? []) as CarEquipment[];

        const toggleItem = (item: CarEquipment) => {
          const next = selected.includes(item)
            ? selected.filter((value) => value !== item)
            : [...selected, item];
          field.onChange(next);
        };

        return (
          <Field>
            <FieldLabel>Wyposażenie</FieldLabel>
            <FieldDescription>
              Opcjonalnie zaznacz elementy wyposażenia pojazdu.
            </FieldDescription>

            <div className="mt-4 space-y-6">
              {EQUIPMENT_CATEGORIES.map((category) => (
                <div key={category.name}>
                  <h4 className="mb-3 text-sm font-medium text-muted-foreground">
                    {category.name}
                  </h4>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {category.items.map((item) => {
                      const checked = selected.includes(item);

                      return (
                        <label
                          key={item}
                          className="flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 transition-colors hover:bg-muted/50 has-disabled:cursor-not-allowed has-disabled:opacity-50"
                        >
                          <Checkbox
                            checked={checked}
                            disabled={isSubmitting}
                            onCheckedChange={() => toggleItem(item)}
                          />
                          <span className="text-sm">{item}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </Field>
        );
      }}
    />
  );
};
