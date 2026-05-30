import { cn } from "@/lib/utils";
import { TextareaHTMLAttributes, forwardRef } from "react";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id ?? props.name;
    return (
      <div className="space-y-1">
        <label htmlFor={inputId} className="block text-sm font-medium text-charcoal-900">
          {label}
          {props.required && <span className="text-clay-600"> *</span>}
        </label>
        <textarea
          ref={ref}
          id={inputId}
          className={cn(
            "w-full rounded-md border border-sand-200 bg-white px-4 py-3 text-charcoal-900 shadow-sm transition focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-700/20 min-h-[120px]",
            error && "border-red-500",
            className
          )}
          aria-invalid={!!error}
          {...props}
        />
        {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
