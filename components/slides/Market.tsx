"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";
import type { CountSpec } from "@/lib/customize";

export function MarketSlide() {
  return (
    <Slide label="Market">
      <SlideContent />
    </Slide>
  );
}

function formatCount(c: CountSpec) {
  return `${c.prefix ?? ""}${c.to.toFixed(c.decimals ?? 0)}${c.suffix ?? ""}`;
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.market;

  return (
    <SlideFit>
      <div ref={root} className="w-[1280px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader
            number="04"
            kicker="Market"
            title={data.title}
            titleAccent={data.titleAccent}
            subtitle={data.subtitle}
          />
        </div>

        <div className="mt-12 grid grid-cols-[1.15fr_0.85fr] gap-12">
          {/* TAM / SAM / SOM bars */}
          <div className="flex flex-col gap-7">
            {data.segments.map((s) => (
              <div key={s.key}>
                <div className="flex items-baseline justify-between">
                  <span data-anim className="mono text-[calc(12px*var(--scale-label))] uppercase tracking-[0.2em] text-ink/55">
                    {s.label}
                  </span>
                  <span
                    data-count={String(s.count.to)}
                    data-prefix={s.count.prefix ?? ""}
                    data-suffix={s.count.suffix ?? ""}
                    data-decimals={String(s.count.decimals ?? 0)}
                    className="display font-semibold text-[calc(42px*var(--scale-title))] leading-none text-ink tnum"
                  >
                    {formatCount(s.count)}
                  </span>
                </div>
                <div className="mt-3 h-2.5 w-full bg-ink/10">
                  <div
                    data-grow-x
                    className="h-full bg-terracotta-300"
                    style={{ width: `${Math.max(4, Math.min(100, s.pct))}%`, transformOrigin: "left center" }}
                  />
                </div>
                <p data-anim className="mt-2.5 text-[calc(17px*var(--scale-body))] leading-relaxed text-ink/55">
                  {s.body}
                </p>
              </div>
            ))}
          </div>

          {/* Insight */}
          <div data-anim className="flex flex-col justify-center border-l-2 border-terracotta-300 pl-8">
            <span className="mono text-[calc(12px*var(--scale-label))] uppercase tracking-[0.26em] text-terracotta-300">
              The opening
            </span>
            <p className="mt-5 display text-[calc(30px*var(--scale-subtitle))] font-medium leading-[1.1] text-ink/90">
              {data.insight}
            </p>
          </div>
        </div>
      </div>
    </SlideFit>
  );
}
