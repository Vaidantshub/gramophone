"use client";

import { useMemo, useState } from "react";
import { FEATURED_RECORDS, type RecordItem } from "@/lib/catalog";
import DiscCascadeCarousel, { type DiscCascadeItem } from "./DiscCascadeCarousel";

export default function FeaturedSection({
  onAddToCart,
}: {
  onAddToCart: (item: RecordItem) => void;
}) {
  const [addedTitle, setAddedTitle] = useState<string | null>(null);

  const carouselItems: DiscCascadeItem[] = useMemo(
    () =>
      FEATURED_RECORDS.map((r) => ({
        title: r.title,
        credits: [
          { label: "Artist", value: r.artist },
          { label: "Year", value: r.year },
          { label: "Format", value: r.format },
          { label: "Condition", value: r.condition },
          { label: "Price", value: `₹${r.price.toLocaleString("en-IN")}` },
        ],
        note: r.note,
        price: r.price,
        src: r.image,
        pattern: r.pattern,
        palette: r.palette,
        alt: `${r.title} — ${r.artist} vinyl record label`,
      })),
    []
  );

  const handleAdd = (_item: DiscCascadeItem, index: number) => {
    const record = FEATURED_RECORDS[index];
    if (!record) return;
    onAddToCart(record);
    setAddedTitle(record.title);
    window.setTimeout(() => {
      setAddedTitle((current) => (current === record.title ? null : current));
    }, 1500);
  };

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="border-b border-brass/50 bg-cream"
    >
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-5 py-10 sm:flex-row sm:items-end sm:px-8 sm:py-12">
        <div>
          <p className="text-[11px] tracking-[0.24em] text-maroon uppercase">
            Featured Records
          </p>
          <h2
            id="featured-heading"
            className="mt-2 font-display text-3xl font-medium text-vinyl sm:text-4xl"
          >
            From the listening rack
          </h2>
        </div>
        <p className="max-w-xs text-xs leading-relaxed text-ink-muted">
          Selected records from the store catalogue screenshots (demo bag only
          — no real payment).
        </p>
      </div>

      <DiscCascadeCarousel
        items={carouselItems}
        brand="New Gramophone House"
        nav={[]}
        indexLabel="All records"
        reviews={false}
        duration={1.2}
        bounce={0.1}
        spin={30}
        background="radial-gradient(ellipse at 50% 54%, #cbb08c 0%, #ad8e68 46%, #7d5f3f 82%, #5c4329 100%)"
        color="#1C120B"
        accent="#9E2E1D"
        serif='"Smokum", "Playfair Display", Georgia, "Times New Roman", serif'
        sans='"Lora", Georgia, "Times New Roman", serif'
        display='"Smokum", "Playfair Display", Georgia, "Times New Roman", serif'
        fontHref="https://fonts.googleapis.com/css2?family=Smokum&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Lora:ital,wght@0,400;0,500;0,600;1,400&display=swap"
        defaultIndex={2}
        onAddToCart={handleAdd}
        addedId={addedTitle}
        ariaLabel="Featured records carousel"
      />
    </section>
  );
}
