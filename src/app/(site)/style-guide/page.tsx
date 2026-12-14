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
import { StitchLine, PulseStitch } from "@/components/decor/Kantha";
import { colorTokens, supportTokens } from "@/lib/tokens";
import { bloodGroups } from "@/lib/blood";

export const metadata: Metadata = { title: "Style Guide", robots: { index: false, follow: false } };

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-border py-10">
      <h2 className="mb-5 text-xl font-bold text-primary-ink">{title}</h2>
      {children}
    </section>
  );
}

type Row = { id: number; name: string; role: string; status: string };
const sampleRows: Row[] = [
  { id: 1, name: "Example user 1", role: "Patient", status: "Active" },
  { id: 2, name: "Example user 2", role: "Doctor", status: "Pending" },
];
const columns: Column<Row>[] = [
  { key: "name", header: "Name" },
  { key: "role", header: "Role" },
  { key: "status", header: "Status", render: (r) => <Badge variant={r.status === "Active" ? "verified" : "warning"}>{r.status}</Badge> },
];

export default function StyleGuide() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-primary-ink sm:text-4xl">Dukhee Style Guide</h1>
      <p className="mt-2 text-muted">Colors, fonts and components. Everything here is example content, not real data.</p>

      <Block title="Colors (design tokens)">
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
        <h3 className="mb-3 mt-6 font-semibold">Support colors</h3>
        <ul className="flex flex-wrap gap-2">
          {supportTokens.map((c) => (
            <li key={c.name} className="flex items-center gap-2 rounded-full border border-border bg-surface py-1 pl-1 pr-3 text-sm">
              <span className="h-6 w-6 rounded-full border border-border" style={{ background: `var(--color-${c.name})` }} />
              {c.name} <span className="font-mono text-muted">{c.hex}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">Rule: never write hex codes in components. Red (emergency) is for emergency and blood only.</p>
      </Block>

      <Block title="Typography">
        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted">Headings — Plus Jakarta Sans</p>
            <p className="font-heading text-4xl font-extrabold text-primary-ink">Healthcare for everyone</p>
            <p className="font-heading text-2xl font-bold">Section heading</p>
          </div>
          <div>
            <p className="text-sm text-muted">Body — Inter (16px minimum)</p>
            <p>Transparent, affordable and accountable healthcare for everyone. 0123456789</p>
            <p className="text-muted">Secondary (muted) text looks like this.</p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-muted">
            <span className="rounded-card border border-border bg-surface px-3 py-2">Card radius 12px</span>
            <span className="rounded-btn border border-border bg-surface px-3 py-2">Button radius 8px</span>
            <span className="rounded-card bg-surface px-3 py-2 shadow-soft">shadow-soft</span>
            <span className="rounded-card bg-surface px-3 py-2 shadow-lift">shadow-lift</span>
          </div>
        </div>
      </Block>

      <Block title="Buttons">
        <div className="flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="emergency" icon={<Phone />}>Emergency</Button>
          <Button icon={<Search />}>With icon</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="mt-3 rounded-card bg-primary p-4"><Button variant="light">Light (on dark)</Button></div>
      </Block>

      <Block title="Forms (Input, Select)">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Name" placeholder="Your name" required />
          <Input label="Mobile number" placeholder="01XXXXXXXXX" inputMode="tel" hint="11-digit number" />
          <Input label="Search" placeholder="Doctor or hospital" icon={<Search />} />
          <Input label="Password" type="password" error="Password must be at least 8 characters" defaultValue="123" />
          <Select label="Blood group" placeholder="Choose" options={bloodGroups.map((g) => ({ value: g, label: g }))} defaultValue="" />
          <Select label="District" icon={<MapPin />} placeholder="All districts" options={[{ value: "Dhaka", label: "Dhaka" }, { value: "Chattogram", label: "Chattogram" }]} defaultValue="" />
        </div>
      </Block>

      <Block title="Badges and ratings">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="verified" />
          <Badge variant="soon" />
          <Badge variant="neutral">Neutral</Badge>
          <Badge variant="warning">Pending</Badge>
          <Badge variant="emergency">Emergency</Badge>
        </div>
        <div className="mt-4 flex flex-col gap-2">
          <RatingStars value={4.5} count={12} />
          <RatingStars value={3} count={1} size="sm" />
          <RatingStars />
          <p className="text-sm text-muted">The ratings above are examples only.</p>
        </div>
      </Block>

      <Block title="Cards (Card, ServiceCard)">
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <h3 className="text-lg font-semibold">Basic card</h3>
            <p className="mt-1 text-muted">For any content.</p>
          </Card>
          <ServiceCard icon={Stethoscope} title="Linked service" text="Clickable" href="/style-guide" />
          <ServiceCard icon={Hospital} title="Coming soon" text="Not clickable" comingSoon tone="green" />
          <ServiceCard icon={Droplet} title="Blood" text="Emergency color" comingSoon tone="emergency" />
          <ServiceCard icon={Ambulance} title="Rating tone" text="Rating color" comingSoon tone="rating" />
        </div>
      </Block>

      <Block title="Section titles">
        <SectionTitle eyebrow="Eyebrow" title="Our services" subtitle="A short subtitle" />
        <SectionTitle title="Left aligned" subtitle="For admin pages" align="left" as="h3" />
      </Block>

      <Block title="Modal">
        <ModalDemo />
      </Block>

      <Block title="Table">
        <Table columns={columns} rows={sampleRows} rowKey={(r) => r.id} caption="Example table" />
      </Block>

      <Block title="Empty state">
        <EmptyState title="Nothing here yet" text="New items will appear here." action={<Button icon={<Plus />}>Add new</Button>} />
      </Block>

      <Block title="Loading">
        <div className="space-y-4">
          <Spinner />
          <div className="space-y-2"><Skeleton className="h-5 w-2/3" /><Skeleton className="h-5 w-1/2" /><Skeleton className="h-24 w-full" /></div>
          <Card padded={false}><Loading label="Fetching data…" /></Card>
        </div>
      </Block>

      <Block title="Decorative (use sparingly)">
        <div className="space-y-4">
          <StitchLine className="text-primary/40" />
          <PulseStitch className="h-10 w-64 text-primary-ink [animation:none] [clip-path:none]" />
        </div>
      </Block>

      <Block title="Layout">
        <ul className="list-inside list-disc space-y-1 text-muted">
          <li>Header — 3 rows: links + emergency hotline, search, category menu (sticky on desktop)</li>
          <li>MobileMenu — slide-in drawer (☰)</li>
          <li>BottomNav — mobile only</li>
          <li>Footer — light, on every page</li>
        </ul>
      </Block>
    </div>
  );
}
