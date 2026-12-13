import { Search, MapPin } from "lucide-react";
import Input from "../Input";
import Select from "../Select";
import Button from "../Button";
import { divisions } from "@/lib/districts";

const groups = Object.fromEntries(
  Object.entries(divisions).map(([div, list]) => [`${div} বিভাগ`, list.map((d) => ({ value: d, label: d }))])
);

// হিরোর নিচের দিকে ঝুলে থাকা সার্চ বক্স
export default function SearchBox() {
  return (
    <section aria-label="ডাক্তার খুঁজুন" className="relative z-20 mx-auto -mt-14 max-w-4xl px-4">
      <form action="/doctors" method="get" role="search" className="grid gap-3 rounded-card border border-border bg-surface p-4 shadow-lift sm:grid-cols-[1.3fr_1fr_auto] sm:items-end">
        <Input name="q" label="কী খুঁজছেন" placeholder="ডাক্তার, বিশেষজ্ঞতা বা হাসপাতাল" icon={<Search />} autoComplete="off" />
        <Select name="district" label="জেলা" placeholder="সব জেলা" groups={groups} icon={<MapPin />} defaultValue="" />
        <Button type="submit" size="md" className="sm:min-h-11">খুঁজুন</Button>
      </form>
    </section>
  );
}
