import { Clock, MapPin, MessageCircle } from "lucide-react";

const WHATSAPP_PLACEHOLDER_URL =
  "https://wa.me/910000000000?text=Hello%20New%20Gramophone%20House%2C%20I%20would%20like%20to%20enquire%20about%20a%20record%20or%20gramophone.";

export default function VisitSection() {
  return (
    <section
      id="visit"
      className="border-b border-brass/50 bg-cream-dark/50 py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="text-[11px] tracking-[0.24em] text-maroon uppercase">
            Visit Us
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium text-vinyl sm:text-4xl lg:text-[2.65rem]">
            Step inside the shop in Chandni Chowk
          </h2>

          <div className="mt-8 space-y-5 border-t border-brass/50 pt-6">
            <div className="flex items-start gap-3.5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-maroon" aria-hidden="true" />
              <div>
                <p className="text-xs tracking-[0.16em] text-brass uppercase">
                  Address
                </p>
                <address className="mt-1 text-base leading-relaxed not-italic text-vinyl">
                  Shop No. 9, Opposite Moti Cinema,
                  <br />
                  Chandni Chowk, Delhi 110006
                </address>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-maroon" aria-hidden="true" />
              <div>
                <p className="text-xs tracking-[0.16em] text-brass uppercase">
                  Opening Hours
                </p>
                <p className="mt-1 text-sm text-ink-muted italic">
                  Hours to be confirmed by the shop before launch.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={WHATSAPP_PLACEHOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-maroon bg-maroon px-6 py-3 text-xs tracking-[0.16em] text-cream uppercase transition-colors hover:bg-maroon-dark"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Message on WhatsApp
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Opposite+Moti+Cinema+Chandni+Chowk+Delhi+110006"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center border border-brass px-6 py-3 text-xs tracking-[0.16em] text-vinyl uppercase transition-colors hover:bg-cream"
            >
              Open directions
            </a>
          </div>

          <p className="mt-3 text-[11px] text-ink-muted">
            WhatsApp button uses a placeholder number for this demo concept.
          </p>
        </div>

        {/* Framed archival location plate */}
        <div className="lg:col-span-6">
          <div className="brass-frame bg-cream p-3">
            <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden border border-brass/50 bg-[#E6D7BE] p-6 text-center">
              {/* Subtle map-grid linework */}
              <svg
                viewBox="0 0 400 300"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                aria-hidden="true"
              >
                <line x1="0" y1="150" x2="400" y2="150" stroke="#B08D45" strokeWidth="1.5" />
                <line x1="200" y1="0" x2="200" y2="300" stroke="#B08D45" strokeWidth="1" strokeDasharray="6 5" />
                <line x1="40" y1="40" x2="360" y2="260" stroke="#B08D45" strokeWidth="0.7" />
                <circle cx="200" cy="150" r="46" fill="none" stroke="#5A1A1A" strokeWidth="1" />
                <circle cx="200" cy="150" r="88" fill="none" stroke="#B08D45" strokeWidth="0.8" />
                <circle cx="200" cy="150" r="6" fill="#5A1A1A" />
              </svg>

              <div className="relative z-10 border border-brass/70 bg-cream/95 px-6 py-5">
                <p className="text-[10px] tracking-[0.22em] text-brass uppercase">
                  Old Delhi · 110006
                </p>
                <p className="retro-script-maroon mt-2 text-2xl sm:text-[1.75rem]">
                  Opposite Moti Cinema
                </p>
                <p className="mt-1.5 text-xs text-ink-muted italic">
                  Storefront photo to be supplied by the shop
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
