"use client";

import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { Checkbox } from "@carvia/ui/checkbox";
import {
  Collapsible,
  CollapsibleContent,
} from "@carvia/ui/collapsible";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@carvia/ui/field";
import {
  Dropzone,
  DropZoneArea,
  DropzoneDescription,
  DropzoneMessage,
  DropzoneTrigger,
  useDropzone,
} from "@/components/dropzone";
import { CloudUploadIcon, Sparkles } from "lucide-react";
import { Spinner } from "@carvia/ui/spinner";
import {
  mapCarTypeToDetails,
  predictCarFromImage,
} from "@/lib/car-prediction";

export const CarPredictionSection = () => {
  const { setValue, formState } = useFormContext();
  const [enabled, setEnabled] = useState(false);
  const [isPredicting, setIsPredicting] = useState(false);
  const [detectedCarType, setDetectedCarType] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const dropzone = useDropzone<File, string>({
    onDropFile: async (file) => {
      setError(null);
      setDetectedCarType(null);
      setIsPredicting(true);

      try {
        const result = await predictCarFromImage(file);
        const details = mapCarTypeToDetails(result.carType);

        setDetectedCarType(result.carType);

        if (!details) {
          setError(
            `Wykryto typ „${result.carType}”, ale nie udało się dopasować marki i modelu.`,
          );
          return { status: "success" as const, result: file };
        }

        setValue("carDetails.brand", details.brand, { shouldValidate: true });
        setValue("carDetails.model", details.model, { shouldValidate: true });

        return { status: "success" as const, result: file };
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Nie udało się przetworzyć zdjęcia";
        setError(message);
        return { status: "error" as const, error: message };
      } finally {
        setIsPredicting(false);
      }
    },
    validation: {
      accept: { "image/*": [".png", ".jpg", ".jpeg", ".webp"] },
      maxSize: 10 * 1024 * 1024,
      maxFiles: 1,
    },
  });

  const handleToggle = (checked: boolean) => {
    setEnabled(checked);
    if (!checked) {
      setError(null);
      setDetectedCarType(null);
      void Promise.all(
        dropzone.fileStatuses.map((file) => dropzone.onRemoveFile(file.id)),
      );
    }
  };

  return (
    <div className="rounded-lg border bg-muted/30 p-4">
      <Field orientation="horizontal" className="items-start gap-3">
        <Checkbox
          id="car-prediction"
          checked={enabled}
          onCheckedChange={(value) => handleToggle(value === true)}
          disabled={formState.isSubmitting || isPredicting}
        />
        <div className="space-y-1">
          <FieldLabel htmlFor="car-prediction" className="font-medium">
            Autouzupełnij markę i model na podstawie zdjęcia
          </FieldLabel>
          <FieldDescription>
            Wrzuć zdjęcie auta, a model CNN uzupełni markę i model za Ciebie.
          </FieldDescription>
        </div>
      </Field>

      <Collapsible open={enabled}>
        <CollapsibleContent className="mt-4 space-y-3 data-open:animate-in data-open:fade-in-0 data-open:slide-in-from-top-2">
          <Dropzone {...dropzone}>
            <div className="flex items-center justify-between gap-2">
              <DropzoneDescription>
                Dodaj jedno zdjęcie pojazdu (JPG, PNG, WEBP)
              </DropzoneDescription>
              <DropzoneMessage />
            </div>
            <DropZoneArea>
              <DropzoneTrigger className="flex w-full flex-col items-center gap-3 rounded-md border border-dashed bg-background p-8 text-center text-sm">
                {isPredicting ? (
                  <Spinner />
                ) : (
                  <CloudUploadIcon className="size-8 text-muted-foreground" />
                )}
                <div>
                  <p className="font-medium">
                    {isPredicting
                      ? "Analizowanie zdjęcia..."
                      : "Kliknij lub przeciągnij zdjęcie"}
                  </p>
                  <p className="text-muted-foreground">
                    Maksymalnie 1 plik, do 10 MB
                  </p>
                </div>
              </DropzoneTrigger>
            </DropZoneArea>
          </Dropzone>

          {detectedCarType && !error && (
            <div className="flex items-center gap-2 rounded-md border border-primary/20 bg-primary/5 px-3 py-2 text-sm">
              <Sparkles className="size-4 text-primary" />
              <span>
                Wykryto: <strong>{detectedCarType}</strong> — uzupełniono markę
                i model.
              </span>
            </div>
          )}

          {error && <FieldError errors={[{ message: error }]} />}
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};
