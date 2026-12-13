import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Search, Phone, Droplet, MapPin, Stethoscope, Hospital, Ambulance, Plus } from "lucide-react";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Select from "@/components/Select";
import Card from "@/components/Card";
import ServiceCard from "@/components/ServiceCard";
import Badge from "@/components/Badge";
import RatingStars from "@/components/RatingStars";
import SectionTitle from "@/components/SectionTitle";
import Table, { type Column } from "@/components/Table";
import EmptyState from "@/components/EmptyState";
import Loading, { Spinner, Skeleton } from "@/components/Loading";
import ModalDemo from "./ModalDemo";
import { StitchLine, StitchWave, Lotus, PulseStitch, KanthaPattern } from "@/components/decor/Kantha";
import { colorTokens, supportTokens } from "@/lib/tokens";

export const metadata: Metadata = { title: "স্টাইল গাইড", robots: { index: false, follow: false } };

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-border py-10">
      <h2 className="mb-5 text-xl font-bold text-primary">{title}</h2>
      {children}
    </section>
  );
}

type Row = { id: number; name: string; role: string; status: string };
const sampleRows: Row[] = [
  { id: 1, name: "উদাহরণ ব্যবহারকারী ১", role: "রোগী", status: "সক্রিয়" },
  { id: 2, name: "উদাহরণ ব্যবহারকারী ২", role: "ডাক্তার", status: "অপেক্ষমাণ" },
];
const columns: Column<Row>[] = [
  { key: "name", header: "নাম" },
  { key: "role", header: "রোল" },
  { key: "status", header: "অবস্থা", render: (r) => <Badge variant={r.status === "সক্রিয়" ? "verified" : "warning"}>{r.status}</Badge> },
];

export default function StyleGuide() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-primary sm:text-4xl">দূঃখি স্টাইল গাইড</h1>
      <p className="mt-2 text-muted">রং, ফন্ট ও কম্পোনেন্টের তালিকা। এখানের সব তথ্য উদাহরণ, আসল নয়।</p>

      <Block title="রং (ডিজাইন টোকেন)">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {colorTokens.map((c) => (
            <li key={c.name} className="overflow-hidden rounded-card border border-border bg-surface">
              <span className="block h-16 border-b border-border" style={{ background: `var(--color-${c.name})` }} />
              <div className="p-3">
                <p className="font-semibold">{c.name}</p>
                <p className="font-mono text-sm text-muted">{c.hex}</p>
                <p className="text-sm text-muted">{c.use}</p>
              </div>
            </li>
          ))}
        </ul>
        <h3 className="mb-3 mt-6 font-semibold">সহায়ক রং</h3>
        <ul className="flex flex-wrap gap-2">
          {supportTokens.map((c) => (
            <li key={c.name} className="flex items-center gap-2 rounded-full border border-border bg-surface py-1 pl-1 pr-3 text-sm">
              <span className="h-6 w-6 rounded-full border border-border" style={{ background: `var(--color-${c.name})` }} />
              {c.name} <span className="font-mono text-muted">{c.hex}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">নিয়ম: কম্পোনেন্টে hex লিখবেন না। লাল (emergency) শুধু জরুরি ও রক্তের জন্য।</p>
      </Block>

      <Block title="ফন্ট">
        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted">হেডিং — Anek Bangla</p>
            <p className="font-heading text-4xl font-bold">সুস্থতা হোক সবার</p>
            <p className="font-heading text-2xl font-semibold">সেকশন শিরোনাম</p>
          </div>
          <div>
            <p className="text-sm text-muted">বডি — Hind Siliguri (ন্যূনতম ১৬px)</p>
            <p className="text-base">স্বচ্ছ, সাশ্রয়ী ও জবাবদিহিমূলক স্বাস্থ্যসেবা — সবার জন্য। ০১২৩৪৫৬৭৮৯</p>
            <p className="text-muted">গৌণ লেখা (muted) এভাবে দেখায়।</p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-muted">
            <span className="rounded-card border border-border bg-surface px-3 py-2">কার্ড রেডিয়াস ১২px</span>
            <span className="rounded-btn border border-border bg-surface px-3 py-2">বোতাম রেডিয়াস ৮px</span>
            <span className="rounded-card bg-surface px-3 py-2 shadow-soft">shadow-soft</span>
            <span className="rounded-card bg-surface px-3 py-2 shadow-lift">shadow-lift</span>
          </div>
        </div>
      </Block>

      <Block title="নিজস্ব নকশা: কাঁথা ও স্পন্দন">
        <p className="mb-5 text-muted">নকশিকাঁথার রানিং স্টিচ (ফোঁড়), পদ্ম মোটিফ আর হৃদস্পন্দন — দূঃখির নিজস্ব পরিচয়। পরিমিত ব্যবহার করুন।</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="space-y-4">
            <p className="font-semibold">StitchLine / StitchWave</p>
            <StitchLine className="text-primary/40" />
            <StitchWave className="text-primary/50" />
          </Card>
          <Card className="flex items-center gap-4">
            <Lotus className="h-24 w-24 shrink-0 text-primary/60" />
            <div><p className="font-semibold">Lotus</p><p className="text-muted">পটভূমির অলংকার, ১০–২৫% স্বচ্ছতায়</p></div>
          </Card>
          <div className="relative overflow-hidden rounded-card bg-primary p-5 text-surface">
            <KanthaPattern id="sg-kantha" className="text-surface opacity-10" />
            <p className="relative font-semibold">KanthaPattern + PulseStitch</p>
            <PulseStitch className="relative mt-2 h-10 w-64 text-rating" />
          </div>
          <div className="stitched rounded-card border border-border bg-surface p-5 [--stitch:var(--color-primary)]">
            <p className="font-semibold">.stitched কার্ড</p>
            <p className="text-muted">ভেতরে ফোঁড়ের বর্ডার; --stitch দিয়ে রং বদলান</p>
          </div>
        </div>
        <p className="mt-4 font-heading text-3xl font-bold"><span className="font-wide">চওড়া শিরোনাম</span> <span className="text-base font-normal text-muted">.font-wide (Anek Bangla wdth অক্ষ)</span></p>
      </Block>

      <Block title="বোতাম (Button)">
        <div className="flex flex-wrap gap-3">
          <Button>প্রধান</Button>
          <Button variant="secondary">সেকেন্ডারি</Button>
          <Button variant="outline">আউটলাইন</Button>
          <Button variant="ghost">ঘোস্ট</Button>
          <Button variant="emergency" icon={<Phone />}>জরুরি</Button>
          <Button icon={<Search />}>আইকনসহ</Button>
          <Button size="lg">বড় বোতাম</Button>
          <Button disabled>নিষ্ক্রিয়</Button>
        </div>
        <div className="mt-3 rounded-card bg-primary p-4"><Button variant="light">লাইট (গাঢ় পটভূমিতে)</Button></div>
      </Block>

      <Block title="ফর্ম (Input, Select)">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="নাম" placeholder="আপনার নাম" required />
          <Input label="মোবাইল নম্বর" placeholder="০১XXXXXXXXX" inputMode="tel" hint="১১ সংখ্যার নম্বর" />
          <Input label="খুঁজুন" placeholder="ডাক্তার বা হাসপাতাল" icon={<Search />} />
          <Input label="পাসওয়ার্ড" type="password" error="পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে" defaultValue="123" />
          <Select label="রক্তের গ্রুপ" placeholder="বেছে নিন" options={["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((g) => ({ value: g, label: g }))} defaultValue="" />
          <Select label="জেলা" icon={<MapPin />} placeholder="সব জেলা" options={[{ value: "ঢাকা", label: "ঢাকা" }, { value: "চট্টগ্রাম", label: "চট্টগ্রাম" }]} defaultValue="" />
        </div>
      </Block>

      <Block title="ব্যাজ (Badge) ও রেটিং (RatingStars)">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="verified" />
          <Badge variant="soon" />
          <Badge variant="neutral">সাধারণ</Badge>
          <Badge variant="warning">অপেক্ষমাণ</Badge>
          <Badge variant="emergency">জরুরি</Badge>
        </div>
        <div className="mt-4 flex flex-col gap-2">
          <RatingStars value={4.5} count={12} />
          <RatingStars value={3} count={1} size="sm" />
          <RatingStars />
          <p className="text-sm text-muted">উপরের রেটিংগুলো শুধু উদাহরণ।</p>
        </div>
      </Block>

      <Block title="কার্ড (Card, ServiceCard)">
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <h3 className="text-lg font-semibold">সাধারণ কার্ড</h3>
            <p className="mt-1 text-muted">যেকোনো তথ্য রাখার জন্য।</p>
          </Card>
          <ServiceCard icon={Stethoscope} title="লিংকসহ সেবা" text="ক্লিক করা যায়" href="/style-guide" />
          <ServiceCard icon={Hospital} title="আসছে এমন সেবা" text="ক্লিক করা যায় না" comingSoon tone="green" />
          <ServiceCard icon={Droplet} title="রক্ত" text="emergency রং" comingSoon tone="emergency" />
          <ServiceCard icon={Ambulance} title="রেটিং টোন" text="rating রং" comingSoon tone="rating" />
        </div>
      </Block>

      <Block title="সেকশন শিরোনাম (SectionTitle)">
        <SectionTitle title="আমাদের সেবা" subtitle="ছোট একটি উপশিরোনাম" />
        <SectionTitle title="বাম দিকে" subtitle="অ্যাডমিন পাতার জন্য" align="left" as="h3" />
      </Block>

      <Block title="মোডাল (Modal)">
        <ModalDemo />
      </Block>

      <Block title="টেবিল (Table)">
        <Table columns={columns} rows={sampleRows} rowKey={(r) => r.id} caption="উদাহরণ টেবিল" />
      </Block>

      <Block title="খালি অবস্থা (EmptyState)">
        <EmptyState title="এখনো কিছু নেই" text="নতুন তথ্য যোগ করলে এখানে দেখা যাবে।" action={<Button icon={<Plus />}>যোগ করুন</Button>} />
      </Block>

      <Block title="লোড হচ্ছে (Loading)">
        <div className="space-y-4">
          <Spinner />
          <div className="space-y-2"><Skeleton className="h-5 w-2/3" /><Skeleton className="h-5 w-1/2" /><Skeleton className="h-24 w-full" /></div>
          <Card padded={false}><Loading label="তথ্য আনা হচ্ছে…" /></Card>
        </div>
      </Block>

      <Block title="লেআউট">
        <ul className="list-inside list-disc space-y-1 text-muted">
          <li>Header — উপরে স্থির; ডেস্কটপে মেনু, মোবাইলে MobileMenu (☰)</li>
          <li>BottomNav — শুধু মোবাইলে, নিচে স্থির</li>
          <li>Footer — সব পাতার নিচে</li>
        </ul>
      </Block>
    </div>
  );
}
