"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/Button";

export function FormSubmitButton({
  label,
  pendingLabel = "Submitting...",
}: {
  label: string;
  pendingLabel?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? pendingLabel : label}
    </Button>
  );
}
