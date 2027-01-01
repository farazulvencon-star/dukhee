"use client";

import { useCallback, useSyncExternalStore } from "react";
import { MAX_LINES, MAX_QTY } from "@/lib/medicineMeta";

/*
 * কার্ট — ব্রাউজারের localStorage-এ শুধু {id, qty} (দাম নয়; দাম সবসময় সার্ভার থেকে)। লগইন লাগে না।
 * একাধিক ট্যাব/কম্পোনেন্ট একসাথে আপডেট হয় ("dukhee-cart" ইভেন্ট + storage ইভেন্ট)।
 */
export type CartLine = { id: number; qty: number };
const KEY = "dukhee_cart_v1";
const EVT = "dukhee-cart";
const EMPTY: CartLine[] = [];
let cache: { raw: string | null; lines: CartLine[] } = { raw: null, lines: EMPTY };

function read(): CartLine[] {
  let raw: string | null = null;
  try { raw = localStorage.getItem(KEY); } catch { return EMPTY; }
  if (raw === cache.raw) return cache.lines;
  let lines: CartLine[] = EMPTY;
  try {
    const v = JSON.parse(raw ?? "[]") as unknown;
    if (Array.isArray(v)) lines = v.map((x) => ({ id: Number(x?.id), qty: Math.min(MAX_QTY, Math.floor(Number(x?.qty))) })).filter((x) => x.id > 0 && x.qty > 0).slice(0, MAX_LINES);
  } catch { /* ignore */ }
  cache = { raw, lines };
  return lines;
}
function write(lines: CartLine[]) {
  try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* ignore */ }
  window.dispatchEvent(new Event(EVT));
}
function subscribe(cb: () => void) {
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", cb);
  return () => { window.removeEventListener(EVT, cb); window.removeEventListener("storage", cb); };
}

export function useCart() {
  const lines = useSyncExternalStore(subscribe, read, () => EMPTY);
  const setQty = useCallback((id: number, qty: number) => {
    const cur = read().filter((l) => l.id !== id);
    const q = Math.max(0, Math.min(MAX_QTY, Math.floor(qty)));
    write(q > 0 ? [...cur, { id, qty: q }].slice(-MAX_LINES) : cur);
  }, []);
  const add = useCallback((id: number, qty = 1) => {
    const have = read().find((l) => l.id === id)?.qty ?? 0;
    const cur = read();
    const q = Math.min(MAX_QTY, have + qty);
    write(have ? cur.map((l) => (l.id === id ? { id, qty: q } : l)) : [...cur, { id, qty: q }].slice(-MAX_LINES));
  }, []);
  const clear = useCallback(() => write([]), []);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  return { lines, add, setQty, clear, count };
}
