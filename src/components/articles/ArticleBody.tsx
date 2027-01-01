import type { ReactNode } from "react";

/*
 * লেখার দেহ — সাধারণ লেখা থেকে নিরাপদে দেখানো (HTML নয়, তাই ক্ষতিকর কোড চলতে পারে না):
 * ফাঁকা লাইনে অনুচ্ছেদ; "## " বড় শিরোনাম, "### " ছোট শিরোনাম; "- " তালিকা; "১. / 1. " নম্বর তালিকা; **মোটা**।
 */
const inline = (s: string): ReactNode[] =>
  s.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4 ? <strong key={i} className="font-medium text-text">{part.slice(2, -2)}</strong> : part,
  );
const NUM = /^[0-9০-৯]+[.)]\s+/;

export default function ArticleBody({ body }: { body: string }) {
  const blocks = String(body ?? "").replace(/\r\n/g, "\n").split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="space-y-5 text-[1.0625rem] leading-[1.85] text-text/85">
      {blocks.map((b, i) => {
        const lines = b.split("\n").map((l) => l.trim()).filter(Boolean);
        if (b.startsWith("### ")) return <h3 key={i} className="pt-2 font-heading text-lg font-medium text-text">{inline(b.slice(4))}</h3>;
        if (b.startsWith("## ")) return <h2 key={i} className="pt-4 font-heading text-xl font-medium text-text sm:text-2xl">{inline(b.slice(3))}</h2>;
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={i} className="space-y-2">
              {lines.map((l, j) => <li key={j} className="flex gap-3"><span aria-hidden className="mt-[0.95rem] h-px w-3 shrink-0 bg-primary" />{inline(l.slice(2))}</li>)}
            </ul>
          );
        }
        if (lines.every((l) => NUM.test(l))) {
          return (
            <ol key={i} className="space-y-2">
              {lines.map((l, j) => <li key={j} className="flex gap-3"><span className="w-6 shrink-0 font-heading text-primary-ink">{l.match(/^[0-9০-৯]+/)?.[0]}</span><span>{inline(l.replace(NUM, ""))}</span></li>)}
            </ol>
          );
        }
        return <p key={i}>{lines.map((l, j) => <span key={j}>{j > 0 && <br />}{inline(l)}</span>)}</p>;
      })}
    </div>
  );
}
