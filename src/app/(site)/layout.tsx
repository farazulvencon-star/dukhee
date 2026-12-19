import SiteShell from "@/components/SiteShell";

// English public site ("/"). The Bengali one is src/app/bn (same pages, "/bn/...").
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
