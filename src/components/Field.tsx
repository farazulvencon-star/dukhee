import type { ReactNode } from "react";

// Input/Select-এর লেবেল, সাহায্য ও ভুলের বার্তা
export default function Field({
  id, label, hint, error, required, children,
}: { id: string; label?: string; hint?: string; error?: string; required?: boolean; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="font-medium text-text">
          {label} {required && <span className="text-emergency" aria-hidden>*</span>}
        </label>
      )}
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm font-medium text-emergency" role="alert">{error}</p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-sm text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

export const controlClass = (invalid?: boolean) =>
  [
    "min-h-11 w-full rounded-btn border bg-surface px-3 text-base text-text placeholder:text-muted/80 transition-colors",
    "focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-primary/30",
    "disabled:cursor-not-allowed disabled:bg-background",
    invalid ? "border-emergency" : "border-border",
  ].join(" ");
