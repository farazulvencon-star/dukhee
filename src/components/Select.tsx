import { useId, type ComponentProps, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import Field, { controlClass } from "./Field";
import { cn } from "@/lib/cn";

type Option = { value: string; label: string };
type Props = ComponentProps<"select"> & {
  label?: string; hint?: string; error?: string; icon?: ReactNode;
  options?: Option[]; groups?: Record<string, Option[]>; placeholder?: string;
};

export default function Select({ label, hint, error, icon, options, groups, placeholder, id, className, required, children, ...rest }: Props) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <Field id={fid} label={label} hint={hint} error={error} required={required}>
      <div className="relative">
        {icon && <span aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-primary-ink [&>svg]:h-5 [&>svg]:w-5">{icon}</span>}
        <select
          id={fid}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${fid}-error` : hint ? `${fid}-hint` : undefined}
          className={cn(controlClass(!!error), "appearance-none pr-10", !!icon && "pl-10", className)}
          {...rest}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          {groups && Object.entries(groups).map(([g, opts]) => (
            <optgroup key={g} label={g}>
              {opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </optgroup>
          ))}
          {children}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
      </div>
    </Field>
  );
}
