"use client";

export function DeleteButton({
  action,
  label = "Delete",
}: {
  action: () => Promise<void>;
  label?: string;
}) {
  return (
    <form
      action={async () => {
        if (confirm("Are you sure you want to delete this item?")) {
          await action();
        }
      }}
    >
      <button
        type="submit"
        className="text-sm font-medium text-red-600 hover:text-red-800"
      >
        {label}
      </button>
    </form>
  );
}
