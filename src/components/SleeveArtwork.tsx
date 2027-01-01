import type { CollectionItem, RecordItem } from "@/lib/catalog";

export function RecordSleeveArt({
  motif,
  tone,
  catalogueNo,
  format,
}: {
  motif: RecordItem["motif"];
  tone: string;
  catalogueNo: string;
  format: string;
}) {
  return (
    <div
      className="relative aspect-square w-full overflow-hidden border border-brass/70"
      style={{ backgroundColor: tone }}
    >
      {/* Subtle printed frame */}
      <div className="pointer-events-none absolute inset-2.5 border border-brass/45" />

      <svg
        viewBox="0 0 240 240"
        className="h-full w-full"
        aria-hidden="true"
      >
        {motif === "concentric" && (
          <g fill="none" stroke="#D0B26D" opacity="0.8">
            <circle cx="120" cy="112" r="66" strokeWidth="1" />
            <circle cx="120" cy="112" r="52" strokeWidth="0.7" />
            <circle cx="120" cy="112" r="38" strokeWidth="1.2" />
            <circle cx="120" cy="112" r="22" strokeWidth="0.7" />
            <circle cx="120" cy="112" r="6" fill="#F5EBD8" stroke="none" />
            <line x1="28" y1="112" x2="212" y2="112" strokeWidth="0.6" opacity="0.5" />
          </g>
        )}

        {motif === "arch" && (
          <g fill="none" stroke="#D0B26D" opacity="0.85">
            <path d="M58 176 L58 106 C58 64 120 44 120 44 C120 44 182 64 182 106 L182 176" strokeWidth="1.2" />
            <path d="M76 176 L76 112 C76 80 120 62 120 62 C120 62 164 80 164 112 L164 176" strokeWidth="0.8" />
            <circle cx="120" cy="118" r="20" strokeWidth="1" />
            <line x1="44" y1="176" x2="196" y2="176" strokeWidth="1" />
          </g>
        )}

        {motif === "sunburst" && (
          <g stroke="#D0B26D" opacity="0.82">
            {Array.from({ length: 16 }).map((_, i) => {
              const angle = (i * Math.PI) / 8;
              const x1 = 120 + Math.cos(angle) * 20;
              const y1 = 112 + Math.sin(angle) * 20;
              const x2 = 120 + Math.cos(angle) * 68;
              const y2 = 112 + Math.sin(angle) * 68;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  strokeWidth={i % 2 === 0 ? "1.2" : "0.6"}
                />
              );
            })}
            <circle cx="120" cy="112" r="20" fill={tone} strokeWidth="1.2" />
            <circle cx="120" cy="112" r="6" fill="#F5EBD8" stroke="none" />
          </g>
        )}

        {motif === "diamond" && (
          <g fill="none" stroke="#D0B26D" opacity="0.85">
            <rect x="74" y="66" width="92" height="92" transform="rotate(45 120 112)" strokeWidth="1.1" />
            <rect x="88" y="80" width="64" height="64" transform="rotate(45 120 112)" strokeWidth="0.7" />
            <rect x="102" y="94" width="36" height="36" transform="rotate(45 120 112)" strokeWidth="1" />
            <circle cx="120" cy="112" r="5" fill="#F5EBD8" stroke="none" />
          </g>
        )}
      </svg>

      {/* Printed archival band */}
      <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between border-t border-brass/50 pt-2 text-[10px] tracking-[0.16em] text-cream/90 uppercase">
        <span>{catalogueNo}</span>
        <span>{format}</span>
      </div>
      <div className="pointer-events-none absolute inset-x-4 top-4 text-center text-[9px] tracking-[0.22em] text-brass-light uppercase">
        Placeholder Sleeve
      </div>
    </div>
  );
}

export function CollectionSleeveArt({ item }: { item: CollectionItem }) {
  return (
    <div
      className="relative z-10 aspect-square w-full overflow-hidden border border-brass shadow-[0_10px_24px_rgba(28,25,23,0.18)]"
      style={{ backgroundColor: item.sleeveBg }}
    >
      {/* Vintage photograph with subtle warm listening-room tint */}
      <img
        src={item.image}
        alt={`${item.title} collection at New Gramophone House`}
        loading="lazy"
        decoding="async"
        width={380}
        height={380}
        className="absolute inset-0 h-full w-full object-cover sepia-[0.22] contrast-[1.04] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      {/* Subtle archival top & bottom scrim so cream lettering stays razor-sharp */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(28,18,12,0.58) 0%, rgba(28,18,12,0.14) 36%, rgba(28,18,12,0.22) 60%, rgba(28,18,12,0.84) 100%)",
        }}
        aria-hidden="true"
      />
      {/* Printed brass sleeve frame */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-3.5">
        <div className="flex h-full w-full flex-col justify-between border border-brass/75 p-3">
          <div className="flex items-center justify-between text-[9px] tracking-[0.2em] text-brass-light uppercase [text-shadow:0_1px_2px_rgba(0,0,0,0.65)]">
            <span>NGH · 1930</span>
            <span>Delhi</span>
          </div>

          <div className="border-t border-brass/65 pt-2">
            <p className="font-display text-xl leading-tight text-cream [text-shadow:0_1px_3px_rgba(0,0,0,0.75)] sm:text-[1.35rem]">
              {item.title}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
