import { NAV_LINKS } from "@/lib/catalog";

export default function Footer() {
  return (
    <footer className="bg-maroon text-cream">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14">
        <div className="flex flex-col gap-8 border-b border-brass/40 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center border border-brass/70 bg-cream px-4 py-2">
              <img
                src="/images/ngh-logo.png"
                alt="New Gramophone House"
                width={127}
                height={107}
                className="h-14 w-auto object-contain contrast-[1.12] saturate-[1.35]"
              />
            </div>
            <p className="retro-script-light text-3xl leading-tight sm:text-4xl">
              New Gramophone House
            </p>
            <p className="mt-2 text-xs tracking-[0.14em] text-brass-light uppercase">
              Est. 1930 · Lahore &amp; Chandni Chowk, Delhi
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/80">
              Shop No. 9, Opposite Moti Cinema, Chandni Chowk, Delhi 110006
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs tracking-[0.14em] text-cream/85 uppercase transition-colors hover:text-brass-light"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-cream/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Demo concept preview only — no real payments, orders, or data
            collection.
          </p>
          <p className="tracking-[0.08em] text-brass-light">
            Concept by ScaleBuzz
          </p>
        </div>
      </div>
    </footer>
  );
}
