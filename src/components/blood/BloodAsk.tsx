"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Modal from "@/components/Modal";
import BloodRequestForm from "./BloodRequestForm";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";

/*
 * রক্তের অনুরোধ পপ-আপে: পাতার যেকোনো "অনুরোধ"/"রক্ত চাই" বোতাম চাপলে ছোট ফর্ম খোলে —
 * নিচে স্ক্রল করে খুঁজতে হয় না। রক্তদাতার কার্ড থেকে খুললে সেই রক্তদাতা বেছে নেওয়া থাকে।
 * ঠিকানায় #request থাকলে (অন্য পাতার লিংক) নিজে থেকেই খোলে।
 */
type Donor = { id: number; name: string; group: string; place: string } | null;
type Ctx = { open: (donor?: Donor, group?: string) => void };
const AskCtx = createContext<Ctx>({ open: () => {} });

export function BloodAskProvider({ lang, group, district, children }: { lang: Lang; group: string; district: string | null; children: ReactNode }) {
  const [state, setState] = useState<{ open: boolean; donor: Donor; group: string; n: number }>({ open: false, donor: null, group, n: 0 });
  const open = (donor: Donor = null, g?: string) => setState((s) => ({ open: true, donor, group: donor?.group ?? g ?? group, n: s.n + 1 }));
  useEffect(() => { if (window.location.hash === "#request") open(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <AskCtx.Provider value={{ open }}>
      {children}
      <Modal open={state.open} onClose={() => setState((s) => ({ ...s, open: false }))} title={lang === "bn" ? "রক্তের অনুরোধ" : "Blood request"}>
        {state.open && (
          <BloodRequestForm
            key={state.n}
            lang={lang}
            bare
            group={state.group}
            district={district}
            chosen={state.donor}
            onClearDonor={() => setState((s) => ({ ...s, donor: null }))}
          />
        )}
      </Modal>
    </AskCtx.Provider>
  );
}

export function AskButton({ donor, group, className, children }: { donor?: Donor; group?: string; className?: string; children: ReactNode }) {
  const { open } = useContext(AskCtx);
  return (
    <button type="button" onClick={() => open(donor ?? null, group)} className={cn("cursor-pointer", className)}>
      {children}
    </button>
  );
}
