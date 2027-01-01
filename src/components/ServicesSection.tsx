import { Disc3, Wrench } from "lucide-react";

const SERVICES = [
  {
    id: "repair",
    icon: Wrench,
    index: "01",
    title: "Gramophone Repair",
    description:
      "Inspection and servicing for vintage wind-up gramophones and classic turntables — springs, governors, tonearm tracking, soundbox alignment, and fresh steel needles fitted by hand.",
    note: "Bring your machine to Shop No. 9 for an in-person check.",
    cta: "Ask about a repair",
  },
  {
    id: "special-orders",
    icon: Disc3,
    index: "02",
    title: "Special Orders",
    description:
      "Looking for a specific 78 RPM shellac pressing, an out-of-print vinyl record, or a hard-to-find spare part? Leave the title or part description with the shop and we will check our shelves and archive sources.",
    note: "Books on music history and care notes can be requested at the counter.",
    cta: "Request a record",
  },
] as const;

export default function ServicesSection() {
  return (
    <section id="services" className="border-b border-brass/50 bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] tracking-[0.24em] text-maroon uppercase">
            Services & Care
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium text-vinyl sm:text-4xl">
            Keeping old machines in voice
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 border-y border-brass md:grid-cols-2">
          {SERVICES.map(({ id, icon: Icon, index, title, description, note, cta }, i) => (
            <div
              key={id}
              className={`flex flex-col py-10 md:py-12 ${
                i === 0
                  ? "border-b border-brass/60 md:border-r md:border-b-0 md:pr-12"
                  : "md:pl-12"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-[0.22em] text-brass uppercase">
                  Service {index}
                </span>
                <Icon className="h-5 w-5 text-maroon" aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-display text-3xl font-medium text-vinyl">
                {title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-[0.98rem]">
                {description}
              </p>

              <p className="mt-5 border-l-2 border-brass pl-3.5 text-xs leading-relaxed text-ink-muted italic">
                {note}
              </p>

              <div className="mt-auto pt-8">
                <a
                  href="#visit"
                  className="inline-flex min-h-[42px] items-center border border-brass px-5 py-2.5 text-[11px] tracking-[0.16em] text-vinyl uppercase transition-colors hover:bg-cream-dark"
                >
                  {cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
