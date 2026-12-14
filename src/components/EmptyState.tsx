import type { ReactNode } from "react";
import { Inbox } from "lucide-react";

export default function EmptyState({ icon, title, text, action }: { icon?: ReactNode; title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-card border border-dashed border-border bg-surface px-6 py-10 text-center">
      <span aria-hidden className="mb-3 grid h-14 w-14 place-items-center rounded-full bg-primary-soft text-primary-ink [&>svg]:h-7 [&>svg]:w-7">
        {icon ?? <Inbox />}
      </span>
      <h3 className="text-lg font-semibold">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-muted">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
