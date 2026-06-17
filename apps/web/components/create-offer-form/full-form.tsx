"use client";

import { Button } from "@carvia/ui/button";
import { Check, Plus } from "lucide-react";
import { StepOne } from "@/components/create-offer-form/step-one";
import { StepTwo } from "@/components/create-offer-form/step-two";
import { StepThree } from "@/components/create-offer-form/step-three";
import { useCreateOffer } from "@/app/(protected)/create/_hooks/use-create-offer";
import { FormProvider } from "react-hook-form";
import { Spinner } from "@carvia/ui/spinner";

export const CarOfferForm = () => {
  const steps = [
    { number: 1, label: "Pojazd" },
    { number: 2, label: "Ogłoszenie" },
    { number: 3, label: "Zdjęcia" },
  ];

  const {
    step: currentStep,
    nextStep,
    prevStep,
    form,
    onSubmit,
    isSubmitting,
  } = useCreateOffer();

  return (
    <form className="space-y-6" onSubmit={onSubmit}>
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                currentStep === step.number
                  ? "bg-primary text-primary-foreground"
                  : currentStep > step.number
                    ? "bg-primary/20 text-primary"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {currentStep > step.number ? (
                <Check className="h-5 w-5" />
              ) : (
                step.number
              )}
            </div>
            <span
              className={`ml-2 hidden text-sm sm:inline ${
                currentStep === step.number
                  ? "font-medium text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {step.label}
            </span>
            {index < steps.length - 1 && (
              <div
                className={`mx-4 h-0.5 w-full sm:w-16 ${
                  currentStep > step.number ? "bg-primary" : "bg-muted"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <FormProvider {...form}>
        {currentStep === 1 && <StepOne />}
        {currentStep === 2 && <StepTwo />}
        {currentStep === 3 && <StepThree />}
        {form.formState.errors.root?.message && (
          <p className="text-sm text-destructive">
            {form.formState.errors.root.message}
          </p>
        )}
      </FormProvider>

      <div className="flex items-center justify-between">
        <Button
          type="button"
          variant="outline"
          onClick={() => prevStep()}
          disabled={currentStep === 1 || isSubmitting}
        >
          Wstecz
        </Button>

        {currentStep < steps.length ? (
          <Button type="button" onClick={() => nextStep()} disabled={isSubmitting}>
            Dalej
          </Button>
        ) : (
          <Button type="submit" className="gap-2" disabled={isSubmitting}>
            {isSubmitting ? <Spinner /> : <Plus className="h-4 w-4" />}
            Dodaj ogłoszenie
          </Button>
        )}
      </div>
    </form>
  );
};
