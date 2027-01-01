"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TIMELINE_CHAPTERS } from "@/lib/catalog";

export default function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 68%",
              end: "bottom 72%",
              scrub: 0.6,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".timeline-item").forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.85,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="heritage"
      ref={sectionRef}
      className="border-b border-brass/50 bg-cream-dark/45 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] tracking-[0.24em] text-maroon uppercase">
            Our Heritage
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium text-vinyl sm:text-4xl lg:text-[2.75rem]">
            From Anarkali Bazaar to Old Delhi
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            Three chapters of a family music house carried across decades — and
            still rooted in the sound of shellac, brass, and needle on groove.
          </p>
        </div>

        <div className="relative mt-14 sm:mt-20">
          {/* Background brass track */}
          <div
            className="absolute top-2 bottom-2 left-4 w-px bg-brass/30 md:left-1/2 md:-translate-x-px"
            aria-hidden="true"
          />
          {/* Scroll-drawn maroon needle line */}
          <div
            ref={lineRef}
            className="absolute top-2 bottom-2 left-4 w-[2px] -translate-x-[0.5px] bg-maroon md:left-1/2 md:-translate-x-px"
            aria-hidden="true"
          />

          <div className="space-y-14 sm:space-y-20">
            {TIMELINE_CHAPTERS.map((chapter, index) => {
              const isEven = index % 2 === 0;
              return (
                <article
                  key={chapter.year}
                  className="timeline-item relative grid grid-cols-1 gap-6 pl-11 md:grid-cols-2 md:items-center md:gap-12 md:pl-0"
                >
                  {/* Brass node dot */}
                  <span
                    className="absolute top-2 left-4 h-3.5 w-3.5 -translate-x-1/2 border-2 border-brass bg-cream md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                    aria-hidden="true"
                  />

                  {/* Copy block */}
                  <div
                    className={
                      isEven
                        ? "md:pr-10 md:text-right"
                        : "md:col-start-2 md:pl-10 md:text-left"
                    }
                  >
                    <p className="retro-year text-4xl sm:text-5xl lg:text-[3.4rem]">
                      {chapter.year}
                    </p>
                    <p className="mt-1 text-xs tracking-[0.2em] text-brass uppercase">
                      {chapter.place}
                    </p>
                    <h3 className="mt-3 font-display text-2xl text-vinyl">
                      {chapter.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.98rem]">
                      {chapter.body}
                    </p>
                  </div>

                  {/* Archival placeholder photo plate */}
                  <div
                    className={
                      isEven
                        ? "md:col-start-2 md:pl-10"
                        : "md:col-start-1 md:row-start-1 md:pr-10"
                    }
                  >
                    <figure className="brass-frame bg-cream p-2.5">
                      <div className="relative aspect-[4/3] w-full overflow-hidden border border-brass/50 bg-[#E6D7BE]">
                        <img
                          src={chapter.image}
                          alt={chapter.imageAlt}
                          loading="lazy"
                          decoding="async"
                          style={{ objectPosition: chapter.imagePosition ?? "center center" }}
                          className={`h-full w-full object-cover ${
                            index === 0
                              ? "sepia-[0.28] contrast-[1.04]"
                              : index === 1
                                ? "sepia-[0.18] contrast-[1.03]"
                                : "contrast-[1.02] saturate-[0.92]"
                          }`}
                        />
                      </div>
                      <figcaption className="mt-2.5 px-1 text-[11px] leading-snug text-ink-muted">
                        {chapter.caption}
                      </figcaption>
                    </figure>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
