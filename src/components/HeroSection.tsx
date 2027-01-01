"use client";

import { useState } from "react";
import Turntable from "./Turntable";

export default function HeroSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section
      id="top"
      className="vintage-sunburst relative overflow-hidden border-b border-brass/70"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-5 pt-10 pb-14 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pt-14 lg:pb-20">
        {/* Copy column */}
        <div className="lg:col-span-5">
          <div className="mb-5 inline-flex items-center gap-3 border border-brass/60 bg-cream/85 px-3.5 py-1.5">
            <span className="h-px w-6 bg-maroon" aria-hidden="true" />
            <p className="text-[11px] font-medium tracking-[0.2em] text-maroon uppercase">
              Est. 1930 · Lahore to Chandni Chowk
            </p>
          </div>

          <h1
            className="vintage-3d-text text-[2.9rem] sm:text-[4rem] lg:text-[4.45rem]"
            data-text="Keeping records spinning since 1930"
          >
            <span className="vintage-3d-face">
              Keeping records spinning since 1930
            </span>
          </h1>

          <p className="mt-6 max-w-md border-l-2 border-maroon bg-cream/80 px-4 py-2.5 text-base leading-relaxed text-vinyl sm:text-[1.03rem]">
            A quiet listening room in Old Delhi for vinyl pressings, 78 RPM
            shellac, restored gramophones, and the needles that keep them
            singing.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#featured"
              className="inline-flex min-h-[48px] items-center justify-center border border-[#262938] bg-[#9E2E1D] px-7 py-3 text-sm font-medium tracking-[0.14em] text-cream uppercase shadow-[3px_3px_0_#262938] transition-colors hover:bg-[#7E2215]"
            >
              Explore records
            </a>
            <a
              href="#visit"
              className="inline-flex min-h-[48px] items-center justify-center border border-[#262938] bg-cream px-7 py-3 text-sm font-medium tracking-[0.14em] text-vinyl uppercase shadow-[3px_3px_0_#262938] transition-colors hover:bg-cream-dark"
            >
              Visit the shop
            </a>
          </div>

          <p className="mt-7 inline-block bg-cream/75 px-3 py-1 text-xs font-medium tracking-[0.06em] text-vinyl">
            Shop No. 9, Opposite Moti Cinema, Chandni Chowk, Delhi 110006
          </p>
        </div>

        {/* Interactive CSS 3D direct-drive turntable */}
        <div className="lg:col-span-7">
          <Turntable
            plinthColor="#4E2D1A"
            topColor="#1C1917"
            platterColor="#C8A252"
            recordColor="#12100E"
            labelColor="#F5EBD8"
            armColor="#D0B26D"
            accentColor="#B83B26"
            lidColor="#D9CBB2"
            backgroundColor="transparent"
            brandName="NGH 1930"
            modelName="CHANDNI"
            artistName="New Gramophone House"
            trackTitle="Evening Raga"
            bpm={86}
            speed={33}
            size={640}
            showLid={true}
            lidOpen={false}
            autoReturn={true}
            autoPlay={false}
            sound={true}
            onPlayingChange={setIsPlaying}
          />

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="border border-[#262938]/60 bg-cream/90 px-3 py-1.5 text-[11px] font-medium tracking-[0.1em] text-vinyl uppercase">
              {isPlaying ? "Now spinning · synthesized demo audio" : "Press START · STOP or drag the tonearm"}
            </span>
            <span className="bg-cream/80 px-2.5 py-1 text-[11px] text-ink-muted">
              No autoplay · 33 / 45 RPM · Pitch · Lid
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
