"use client";

import { useActionState } from "react";
import { submitMember, type ActionState } from "@/features/forms/actions";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { FormSubmitButton } from "./FormSubmitButton";
import { Alert } from "@/components/ui/Alert";

const initial: ActionState = { success: false, message: "" };

export function MemberForm() {
  const [state, action] = useActionState(submitMember, initial);

  return (
    <form action={action} className="mx-auto max-w-xl space-y-6">
      <Input
        label="Full name"
        name="name"
        required
        error={state.errors?.name?.[0]}
      />
      <Input
        label="Email"
        name="email"
        type="email"
        required
        error={state.errors?.email?.[0]}
      />
      <Input
        label="Tribe or nation (optional)"
        name="tribe"
        error={state.errors?.tribe?.[0]}
      />
      <Textarea
        label="Why would you like to join? (optional)"
        name="message"
        rows={4}
        error={state.errors?.message?.[0]}
      />
      {state.message && (
        <Alert type={state.success ? "success" : "error"} message={state.message} />
      )}
      {!state.success && <FormSubmitButton label="Become a Member" />}
    </form>
  );
}
