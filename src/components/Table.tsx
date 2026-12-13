import type { ReactNode } from "react";
import EmptyState from "./EmptyState";
import { cn } from "@/lib/cn";

export type Column<T> = { key: string; header: string; render?: (row: T) => ReactNode; className?: string };

// অ্যাডমিন প্যানেলেও ব্যবহারযোগ্য। ছোট স্ক্রিনে আড়াআড়ি স্ক্রল।
export default function Table<T extends Record<string, unknown>>({ columns, rows, rowKey, caption, empty }: {
  columns: Column<T>[]; rows: T[]; rowKey: (row: T) => string | number; caption?: string; empty?: { title: string; text?: string };
}) {
  if (rows.length === 0) return <EmptyState title={empty?.title ?? "Nothing here yet"} text={empty?.text} />;
  return (
    <div className="overflow-x-auto rounded-card border border-border bg-surface shadow-soft">
      <table className="w-full min-w-[32rem] border-collapse text-left">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="bg-background">
          <tr>
            {columns.map((c) => (
              <th key={c.key} scope="col" className={cn("border-b border-border px-4 py-3 font-semibold text-muted", c.className)}>{c.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={rowKey(r)} className="border-b border-border last:border-0 hover:bg-background/60">
              {columns.map((c) => (
                <td key={c.key} className={cn("px-4 py-3", c.className)}>{c.render ? c.render(r) : String(r[c.key] ?? "")}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
