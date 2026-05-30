import { cn } from "@/lib/utils";

export function Alert({
  type = "success",
  message,
}: {
  type?: "success" | "error";
  message: string;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "rounded-md px-4 py-3 text-sm font-medium",
        type === "success" && "bg-green-50 text-green-800 border border-green-200",
        type === "error" && "bg-red-50 text-red-800 border border-red-200"
      )}
    >
      {message}
    </div>
  );
}
