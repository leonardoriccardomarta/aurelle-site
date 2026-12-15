import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-width section">
      <p className="eyebrow">404 &middot; Aurelle Studio</p>
      <h1 className="mt-4 max-w-[16ch] text-[clamp(2.5rem,1.2rem+5.5vw,5.5rem)] leading-[1.05]">
        This page does not exist.
      </h1>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <Link href="/" className="btn">
          Aurelle Studio Home
        </Link>
        <Link href="/themes/mirel" className="link inline-flex min-h-11 items-center text-[0.9375rem]">
          Explore Mirel Theme
        </Link>
        <Link href="/services" className="link inline-flex min-h-11 items-center text-[0.9375rem]">
          Custom Services
        </Link>
        <Link href="/docs" className="link inline-flex min-h-11 items-center text-[0.9375rem]">
          Documentation
        </Link>
      </div>
    </div>
  );
}
