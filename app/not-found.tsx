import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="shell py-20 lg:py-28">
      <h1 className="text-[clamp(2.1rem,4.4vw,3.4rem)]">This path does not lead anywhere</h1>
      <p className="mt-4 max-w-xl text-lg text-ink-soft">
        The page may have moved, or the address may have a typing mistake. Try one of these instead.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="/kashmir-packages" className="btn btn-primary">
          Kashmir packages
        </Link>
        <Link href="/destinations" className="btn btn-outline">
          Destinations
        </Link>
        <Link href="/" className="btn btn-outline">
          Home
        </Link>
      </div>
    </div>
  );
}
