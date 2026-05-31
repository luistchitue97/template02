"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { MaskedWord } from "@/components/ui/MaskedWord";

export function CoverSlide() {
  return (
    <Slide label="Cover">
      <SlideContent />
    </Slide>
  );
}

function Words({ text, accent }: { text: string; accent?: boolean }) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  return (
    <span className="flex flex-wrap gap-x-[0.25em]">
      {words.map((w, i) => (
        <MaskedWord key={`${w}-${i}`} innerClassName={accent ? "text-terracotta-300" : undefined}>
          {w}
        </MaskedWord>
      ))}
    </span>
  );
}

function SlideContent() {
  const { config } = useCustomize();
  const { identity } = config;
  const root = useSlideIntro<HTMLDivElement>();

  return (
    <SlideFit>
      <div ref={root} className="w-[1280px] max-w-[88vw]">
        {/* Top meta row */}
        <div className="mono flex items-center justify-between text-[calc(13px*var(--scale-label))] uppercase tracking-[0.3em]">
          <span data-anim className="text-ink/55">
            <span className="text-terracotta-300">{identity.companyName}</span>
            <span className="text-ink/30"> · </span>
            {identity.location}
          </span>
          <span data-anim className="text-ink/45">{identity.stage}</span>
        </div>

        {/* Hero */}
        <h1 className="mt-24 display font-semibold text-[calc(150px*var(--scale-display))] leading-[0.92] tracking-tightest-display text-ink">
          <Words text={identity.heroLineA} />
          <span className="flex flex-wrap items-baseline gap-x-[0.25em]">
            <Words text={identity.heroLineB} accent />
            <span
              data-pulse
              className="ml-2 inline-block h-4 w-4 translate-y-[-0.25em] bg-terracotta-300"
              aria-hidden
            />
          </span>
        </h1>

        <p data-anim className="mt-7 max-w-[58ch] text-[calc(23px*var(--scale-subtitle))] leading-snug text-ink/60">
          {identity.oneLiner}
        </p>

        {/* Raise block + meta */}
        <div className="mt-20 flex items-stretch gap-7">
          <div data-anim className="bg-terracotta-300 px-7 py-5 text-cream">
            <div className="mono text-[calc(11px*var(--scale-label))] uppercase tracking-[0.28em] text-cream/70">
              Raising
            </div>
            <div className="mt-1.5 display font-semibold text-[calc(44px*var(--scale-title))] leading-none tnum">
              {identity.roundSize}
            </div>
            <div className="mono mt-1.5 text-[calc(12px*var(--scale-label))] tracking-[0.1em] text-cream/80">
              {identity.valuationCap}
            </div>
          </div>

          <div className="flex flex-1 items-center border-l border-ink/15 pl-8">
            <div className="mono grid w-full grid-cols-3 gap-8 text-[calc(12px*var(--scale-label))] uppercase tracking-[0.22em]">
              <div data-anim>
                <div className="text-ink/35">Presented by</div>
                <div className="mt-1.5 normal-case tracking-normal text-ink/85 text-[calc(15px*var(--scale-body))]">
                  {identity.presenter}{identity.presenterRole ? `, ${identity.presenterRole}` : ""}
                </div>
              </div>
              <div data-anim>
                <div className="text-ink/35">Date</div>
                <div className="mt-1.5 normal-case tracking-normal text-ink/85 text-[calc(15px*var(--scale-body))]">
                  {identity.date}
                </div>
              </div>
              <div data-anim>
                <div className="text-ink/35">Contact</div>
                <div className="mt-1.5 normal-case tracking-normal text-ink/85 text-[calc(15px*var(--scale-body))]">
                  {identity.contact}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFit>
  );
}
