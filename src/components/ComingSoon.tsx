import type { ReactNode } from "react";
import { Clock } from "lucide-react";
import Button from "./Button";

// এখনো তৈরি হয়নি এমন পাতার জন্য (ভাঙা লিংক এড়াতে)
export default function ComingSoon({ title, text, icon, extra }: { title: string; text?: string; icon?: ReactNode; extra?: ReactNode }) {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <span aria-hidden className="mb-4 grid h-16 w-16 place-items-center rounded-full bg-primary-soft text-primary-ink [&>svg]:h-8 [&>svg]:w-8">
        {icon ?? <Clock />}
      </span>
      <h1 className="text-3xl font-bold text-primary-ink">{title}</h1>
      <p className="mt-2 text-muted">{text ?? "This service is coming soon. Thank you for your patience."}</p>
      {extra && <div className="mt-6 w-full">{extra}</div>}
      <Button href="/" variant="outline" className="mt-6">Back to home</Button>
    </section>
  );
}
