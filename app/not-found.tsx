import Link from "next/link";
import { Compass, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center bg-ivory px-4 pt-24 pb-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-forest text-gold-light">
        <Compass className="h-7 w-7" />
      </div>
      <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
        Off the Map • 404
      </p>
      <h1 className="mt-3 font-serif text-4xl font-medium text-forest sm:text-5xl">
        Even Great Explorers Take a Wrong Turn
      </h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
        The page you&rsquo;re seeking has moved beyond the horizon. Return home
        or browse our curated journeys across India and beyond.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-ivory transition hover:bg-forest-light"
        >
          <span>Return Home</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/trips"
          className="inline-flex items-center gap-2 rounded-full border border-forest px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-forest transition hover:bg-forest hover:text-ivory"
        >
          <span>Explore Trips</span>
        </Link>
      </div>
    </div>
  );
}
