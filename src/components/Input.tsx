import { useId, type ComponentProps, type ReactNode } from "react";
import Field, { controlClass } from "./Field";
import { cn } from "@/lib/cn";

type Props = ComponentProps<"input"> & { label?: string; hint?: string; error?: string; icon?: ReactNode };

export default function Input({ label, hint, error, icon, id, className, required, ...rest }: Props) {
  const auto = useId();
  const fid = id ?? auto;
  const described = error ? `${fid}-error` : hint ? `${fid}-hint` : undefined;
  return (
    <Field id={fid} label={label} hint={hint} error={error} required={required}>
      <div className="relative">
        {icon && <span aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-primary-ink [&>svg]:h-5 [&>svg]:w-5">{icon}</span>}
        <input
          id={fid}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={described}
          className={cn(controlClass(!!error), !!icon && "pl-10", className)}
          {...rest}
        />
      </div>
    </Field>
  );
}
