"use client";

import { useActionState } from "react";
import { submitContact, type ActionState } from "@/features/forms/actions";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { FormSubmitButton } from "./FormSubmitButton";
import { Alert } from "@/components/ui/Alert";

const initial: ActionState = { success: false, message: "" };

export function ContactForm() {
  const [state, action] = useActionState(submitContact, initial);

  return (
    <form action={action} className="mx-auto max-w-xl space-y-6">
      <Input label="Name" name="name" required error={state.errors?.name?.[0]} />
      <Input
        label="Email"
        name="email"
        type="email"
        required
        error={state.errors?.email?.[0]}
      />
      <Input label="Subject (optional)" name="subject" />
      <Textarea
        label="Message"
        name="message"
        required
        rows={6}
        error={state.errors?.message?.[0]}
      />
      {state.message && (
        <Alert type={state.success ? "success" : "error"} message={state.message} />
      )}
      {!state.success && <FormSubmitButton label="Send Message" />}
    </form>
  );
}
