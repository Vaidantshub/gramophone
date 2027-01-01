"use client";

import { useState } from "react";
import { COLLECTIONS } from "@/lib/catalog";
import { CollectionSleeveArt } from "./SleeveArtwork";

export default function CollectionsSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="collections"
      className="overflow-x-clip border-b border-brass/50 bg-cream py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-brass/50 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] tracking-[0.24em] text-maroon uppercase">
              Shop by Collection
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-vinyl sm:text-4xl">
              From the shelves
            </h2>
          </div>
          <p className="text-xs tracking-[0.06em] text-ink-muted">
            Hover or tap a sleeve to draw the disc partway out
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {COLLECTIONS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="sleeve-group group flex flex-col"
                data-open={isOpen ? "true" : "false"}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-label={`${item.title} collection — ${isOpen ? "hide" : "preview"} record disc`}
                  className="relative mr-10 w-[calc(100%-2.5rem)] cursor-pointer text-left focus-visible:outline-offset-4 sm:mr-12 sm:w-[calc(100%-3rem)]"
                >
                  {/* Sliding vinyl / shellac disc behind sleeve */}
                  <div
                    className="sleeve-disc vinyl-grooves pointer-events-none absolute top-[4%] right-0 z-0 flex aspect-square h-[92%] items-center justify-center rounded-full border border-vinyl shadow-[0_8px_20px_rgba(28,25,23,0.28)]"
                    aria-hidden="true"
                  >
                    <div className="flex h-[34%] w-[34%] flex-col items-center justify-center rounded-full border border-brass bg-maroon text-center">
                      <span className="text-[7px] tracking-[0.14em] text-cream uppercase">
                        NGH
                      </span>
                      <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-cream" />
                    </div>
                  </div>

                  {/* Textured front sleeve */}
                  <CollectionSleeveArt item={item} />
                </button>

                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 border-b border-brass/40 pb-3">
                  <div className="min-w-0">
                    <h3 className="font-display text-xl text-vinyl">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {item.subtitle}
                    </p>
                  </div>
                  <a
                    href={item.href}
                    className="shrink-0 text-[10px] tracking-[0.14em] text-maroon uppercase underline-offset-4 hover:underline"
                  >
                    {item.countNote}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
