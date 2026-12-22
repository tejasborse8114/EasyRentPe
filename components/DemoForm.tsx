"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2 } from "lucide-react";

const demoFormSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .regex(/^[0-9+\-\s]+$/, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  propertyName: z.string().min(2, "Please enter your property name"),
  numberOfBeds: z.coerce
    .number({ invalid_type_error: "Please enter the number of beds" })
    .int("Please enter a whole number")
    .positive("Number of beds must be greater than 0"),
  propertyType: z.enum(["hostel", "pg"], {
    errorMap: () => ({ message: "Please select a property type" }),
  }),
  message: z.string().optional(),
});

type DemoFormValues = z.infer<typeof demoFormSchema>;

export default function DemoForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<DemoFormValues>({
    resolver: zodResolver(demoFormSchema),
    defaultValues: { propertyType: "hostel" },
  });

  const onSubmit = async (data: DemoFormValues) => {
    setSubmitError(null);
    const response = await fetch("/api/demo-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      setSubmitError("Something went wrong sending your request. Please try again or call us directly.");
      return;
    }

    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="card flex flex-col items-center gap-3 py-12 text-center border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-md rounded-2xl">
        <CheckCircle2 className="h-10 w-10 text-[#00A859]" aria-hidden="true" />
        <h3 className="text-xl font-bold text-[#0B2545] dark:text-white">Thanks! Our team will reach out within one business day.</h3>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="btn-secondary mt-2"
        >
          Submit another request
        </button>
      </div>
    );
  }

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#00A859] focus:outline-none focus:ring-2 focus:ring-[#00A859]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 transition-all";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="card space-y-5 border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-md p-6 sm:p-8 rounded-2xl">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
            Full name
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className={inputClass}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p id="fullName-error" role="alert" className="mt-1.5 text-xs text-rose-500 font-medium">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
            Phone number
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={inputClass}
            {...register("phone")}
          />
          {errors.phone && (
            <p id="phone-error" role="alert" className="mt-1.5 text-xs text-rose-500 font-medium">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={inputClass}
          {...register("email")}
        />
        {errors.email && (
          <p id="email-error" role="alert" className="mt-1.5 text-xs text-rose-500 font-medium">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="propertyName" className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
            Property name
          </label>
          <input
            id="propertyName"
            type="text"
            aria-invalid={!!errors.propertyName}
            aria-describedby={errors.propertyName ? "propertyName-error" : undefined}
            className={inputClass}
            {...register("propertyName")}
          />
          {errors.propertyName && (
            <p id="propertyName-error" role="alert" className="mt-1.5 text-xs text-rose-500 font-medium">
              {errors.propertyName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="numberOfBeds" className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
            Number of beds
          </label>
          <input
            id="numberOfBeds"
            type="number"
            min={1}
            aria-invalid={!!errors.numberOfBeds}
            aria-describedby={errors.numberOfBeds ? "numberOfBeds-error" : undefined}
            className={inputClass}
            {...register("numberOfBeds")}
          />
          {errors.numberOfBeds && (
            <p id="numberOfBeds-error" role="alert" className="mt-1.5 text-xs text-rose-500 font-medium">
              {errors.numberOfBeds.message}
            </p>
          )}
        </div>
      </div>

      <fieldset>
        <legend className="block text-sm font-semibold text-slate-700 dark:text-slate-200">Property type</legend>
        <div className="mt-2 flex gap-5">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
            <input type="radio" value="hostel" className="h-4 w-4 text-[#00A859] focus:ring-[#00A859]" {...register("propertyType")} />
            Hostel
          </label>
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
            <input type="radio" value="pg" className="h-4 w-4 text-[#00A859] focus:ring-[#00A859]" {...register("propertyType")} />
            PG
          </label>
        </div>
        {errors.propertyType && (
          <p role="alert" className="mt-1.5 text-xs text-rose-500 font-medium">
            {errors.propertyType.message}
          </p>
        )}
      </fieldset>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
          Message <span className="text-slate-400 font-normal">(optional)</span>
        </label>
        <textarea
          id="message"
          rows={4}
          className={inputClass}
          {...register("message")}
        />
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full sm:w-auto">
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        Request a Demo
      </button>
      {submitError && (
        <p role="alert" className="text-sm text-rose-400 font-medium">
          {submitError}
        </p>
      )}
    </form>
  );
}
