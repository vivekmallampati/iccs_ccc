"use client";

import { useActionState } from "react";
import { submitInternship, type ActionState } from "@/features/forms/actions";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { FormSubmitButton } from "./FormSubmitButton";
import { Alert } from "@/components/ui/Alert";

const initial: ActionState = { success: false, message: "" };

export function InternshipForm() {
  const [state, action] = useActionState(submitInternship, initial);

  return (
    <form action={action} encType="multipart/form-data" className="mx-auto max-w-xl space-y-6">
      <Input label="Full name" name="name" required error={state.errors?.name?.[0]} />
      <Input
        label="Email"
        name="email"
        type="email"
        required
        error={state.errors?.email?.[0]}
      />
      <Input label="Tribe or nation (optional)" name="tribe" />
      <Input
        label="Age"
        name="age"
        type="number"
        min={14}
        max={35}
        required
        error={state.errors?.age?.[0]}
      />
      <Input
        label="Education (school, program, or degree)"
        name="education"
        required
        error={state.errors?.education?.[0]}
      />
      <Textarea
        label="Interest areas (cultural heritage, language preservation, research topics)"
        name="interestAreas"
        required
        rows={5}
        error={state.errors?.interestAreas?.[0]}
      />
      <div className="space-y-1">
        <label htmlFor="resume" className="block text-sm font-medium text-charcoal-900">
          Resume (PDF) <span className="text-clay-600">*</span>
        </label>
        <input
          id="resume"
          name="resume"
          type="file"
          accept="application/pdf"
          required
          className="w-full rounded-md border border-sand-200 bg-white px-4 py-3 min-h-[44px] file:mr-4 file:rounded file:border-0 file:bg-forest-800 file:px-4 file:py-2 file:text-sm file:text-white"
        />
        {state.errors?.resume && (
          <p className="text-sm text-red-600">{state.errors.resume[0]}</p>
        )}
        <p className="text-xs text-charcoal-700">Maximum file size: 5MB</p>
      </div>
      {state.message && (
        <Alert type={state.success ? "success" : "error"} message={state.message} />
      )}
      {!state.success && <FormSubmitButton label="Submit Application" />}
    </form>
  );
}
