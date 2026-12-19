import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";
import { alternates } from "@/content/pages";

export const metadata: Metadata = { alternates: alternates("/", "en") };

export default function Home() {
  return <HomePage lang="en" />;
}
