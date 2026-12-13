import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-bold text-brand">পাতাটি পাওয়া যায়নি</h1>
      <Link href="/" className="mt-6 rounded-full bg-brand px-6 py-3 font-semibold text-white">হোমে ফিরে যান</Link>
    </main>
  );
}
