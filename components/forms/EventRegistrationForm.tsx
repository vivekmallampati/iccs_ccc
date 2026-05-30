"use client";

import { useActionState } from "react";
import { registerForEvent, type ActionState } from "@/features/forms/actions";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { FormSubmitButton } from "./FormSubmitButton";
import { Alert } from "@/components/ui/Alert";

const initial: ActionState = { success: false, message: "" };

export function EventRegistrationForm({
  eventId,
  disabled,
}: {
  eventId: string;
  disabled?: boolean;
}) {
  const [state, action] = useActionState(registerForEvent, initial);

  if (disabled) {
    return (
      <Alert
        type="error"
        message="Registration is currently closed for this event."
      />
    );
  }

  return (
    <form action={action} className="space-y-6">
      <input type="hidden" name="eventId" value={eventId} />
      <Input label="Full name" name="name" required error={state.errors?.name?.[0]} />
      <Input
        label="Email"
        name="email"
        type="email"
        required
        error={state.errors?.email?.[0]}
      />
      <Input label="Tribe or nation (optional)" name="tribe" />
      <Textarea label="Notes (optional)" name="notes" rows={3} />
      {state.message && (
        <Alert type={state.success ? "success" : "error"} message={state.message} />
      )}
      {!state.success && <FormSubmitButton label="Register for Event" />}
    </form>
  );
}
