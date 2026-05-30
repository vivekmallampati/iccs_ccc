"use client";

import { useActionState } from "react";
import { subscribeNewsletter, type ActionState } from "@/features/forms/actions";
import { FormSubmitButton } from "./FormSubmitButton";
import { Alert } from "@/components/ui/Alert";
import { cn } from "@/lib/utils";

const initial: ActionState = { success: false, message: "" };

export function NewsletterForm({
  source = "footer",
  variant = "light",
}: {
  source?: string;
  variant?: "light" | "dark";
}) {
  const [state, action] = useActionState(subscribeNewsletter, initial);
  const dark = variant === "dark";

  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="source" value={source} />
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="email"
          name="email"
          required
          placeholder="Your email address"
          aria-label="Email address"
          className={cn(
            "min-h-[44px] flex-1 rounded-md border px-4 py-2 text-sm focus:outline-none focus:ring-2",
            dark
              ? "border-forest-700 bg-forest-800 text-white placeholder:text-sand-200 focus:ring-clay-500"
              : "border-sand-200 bg-white text-charcoal-900 focus:ring-forest-700"
          )}
        />
        <FormSubmitButton label="Subscribe" />
      </div>
      {state.errors?.email && (
        <p className="text-sm text-red-400">{state.errors.email[0]}</p>
      )}
      {state.message && (
        <Alert type={state.success ? "success" : "error"} message={state.message} />
      )}
    </form>
  );
}
