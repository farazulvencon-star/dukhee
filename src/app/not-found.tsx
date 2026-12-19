import SiteShell from "@/components/SiteShell";
import EmptyState from "@/components/EmptyState";
import Button from "@/components/Button";
import { getLang } from "@/lib/lang";

export default async function NotFound() {
  const lang = await getLang();
  const bn = lang === "bn";
  return (
    <SiteShell lang={lang}>
      <div className="mx-auto flex w-full max-w-xl flex-1 items-center px-4 py-16">
        <div className="w-full">
          <EmptyState
            title={bn ? "পাতাটি পাওয়া যায়নি" : "Page not found"}
            text={bn ? "লিংকটি ভুল হতে পারে, বা পাতাটি সরিয়ে নেওয়া হয়েছে।" : "The link may be wrong, or the page has moved."}
            action={<Button href="/">{bn ? "হোমে ফিরে যান" : "Back to home"}</Button>}
          />
        </div>
      </div>
    </SiteShell>
  );
}
