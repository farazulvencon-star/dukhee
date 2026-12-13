"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, MapPin, Stethoscope, Hospital, Droplet } from "lucide-react";
import Input from "../Input";
import Select from "../Select";
import Button from "../Button";
import { divisions } from "@/lib/districts";
import { bloodGroups } from "@/lib/blood";
import { cn } from "@/lib/cn";

const districtGroups = Object.fromEntries(
  Object.entries(divisions).map(([div, list]) => [`${div} বিভাগ`, list.map((d) => ({ value: d, label: d }))])
);

const tabs = [
  { id: "doctor", label: "ডাক্তার", icon: Stethoscope, action: "/doctors", placeholder: "নাম বা বিশেষজ্ঞতা" },
  { id: "hospital", label: "হাসপাতাল", icon: Hospital, action: "/hospitals", placeholder: "হাসপাতাল বা ডায়াগনস্টিক" },
  { id: "blood", label: "রক্ত", icon: Droplet, action: "/blood", placeholder: "" },
] as const;

// সাধারণ বিশেষজ্ঞতা — দ্রুত এক ট্যাপে খোঁজা (এগুলো ক্যাটাগরি, কোনো ডাক্তারের তথ্য নয়)
const quick = ["মেডিসিন", "শিশু", "গাইনি", "হৃদরোগ", "চর্ম", "দাঁত", "চোখ", "নাক-কান-গলা"];

export default function SearchBox() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("doctor");
  const t = tabs.find((x) => x.id === tab)!;
  const blood = tab === "blood";

  return (
    <section aria-label="খুঁজুন" className="relative z-20 mx-auto -mt-20 max-w-4xl px-4">
      <div className="rounded-card border border-border bg-surface p-2 shadow-lift">
        <div role="tablist" aria-label="কী খুঁজবেন" className="grid grid-cols-3 gap-1 rounded-btn bg-background p-1">
          {tabs.map(({ id, label, icon: Icon }) => {
            const active = id === tab;
            const red = id === "blood";
            return (
              <button
                key={id}
                role="tab"
                type="button"
                id={`tab-${id}`}
                aria-selected={active}
                aria-controls="search-panel"
                onClick={() => setTab(id)}
                className={cn(
                  "flex min-h-11 items-center justify-center gap-1.5 rounded-btn font-semibold transition-colors",
                  active ? (red ? "bg-emergency text-surface shadow-soft" : "bg-primary text-surface shadow-soft") : "text-muted hover:text-text"
                )}
              >
                <Icon className="h-5 w-5" aria-hidden /> {label}
              </button>
            );
          })}
        </div>

        <form key={tab} id="search-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} action={t.action} method="get" className="grid animate-fade-up gap-3 p-3 sm:grid-cols-[1.3fr_1fr_auto] sm:items-end">
          {blood ? (
            <Select name="group" label="রক্তের গ্রুপ" placeholder="গ্রুপ বেছে নিন" options={bloodGroups.map((g) => ({ value: g, label: g }))} icon={<Droplet />} defaultValue="" />
          ) : (
            <Input name="q" label="কী খুঁজছেন" placeholder={t.placeholder} icon={<Search />} autoComplete="off" />
          )}
          <Select name="district" label="জেলা" placeholder="সব জেলা" groups={districtGroups} icon={<MapPin />} defaultValue="" />
          <Button type="submit" variant={blood ? "emergency" : "primary"} icon={<Search />}>খুঁজুন</Button>
        </form>

        {tab === "doctor" && (
          <div className="flex items-center gap-2 overflow-x-auto px-3 pb-3 no-scrollbar">
            <span className="shrink-0 text-sm text-muted">জনপ্রিয়:</span>
            {quick.map((q) => (
              <Link key={q} href={`/doctors?q=${encodeURIComponent(q)}`} className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-dashed border-primary/35 px-4 font-medium text-primary hover:border-solid hover:bg-primary-soft">
                {q}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
