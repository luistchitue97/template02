"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";
import type { BarTone } from "@/lib/customize";

const BAR_CLASSES: Record<BarTone, string> = {
  committed:   "mono h-7 bg-terracotta-300 px-3 py-1 text-[13px] tracking-wide text-cream leading-tight",
  "in-flight": "mono h-7 bg-ink/80 px-3 py-1 text-[13px] tracking-wide text-cream leading-tight",
  exploratory: "mono h-7 border border-ink/30 bg-transparent px-3 py-1 text-[13px] tracking-wide text-ink/80 leading-tight",
};

export function RoadmapSlide() {
  return (
    <Slide label="Roadmap">
      <SlideContent />
    </Slide>
  );
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.roadmap;
  // The gantt math is fixed to a 4-column quarter grid; column labels are
  // configurable but the timeline is always 0..4.
  const columns = data.columns.slice(0, 4);
  return (
    <SlideFit>
      <div ref={root} className="w-[1280px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader
            number="10"
            kicker="Roadmap"
            title={data.title}
            titleAccent={data.titleAccent}
            subtitle={data.subtitle}
          />
        </div>

        <div data-anim className="mt-12 border border-ink/12 bg-cream-50/50">
          <div className="mono grid grid-cols-[160px_repeat(4,1fr)] border-b border-ink/12 text-[13px] uppercase tracking-[0.2em] text-ink/55">
            <div className="px-4 py-3">Lane</div>
            {columns.map((q) => (
              <div key={q} className="border-l border-ink/10 px-4 py-3 tnum">{q}</div>
            ))}
          </div>

          {data.lanes.map((lane) => {
            const laneBars = data.bars.filter((b) => b.laneRoman === lane.roman);
            return (
              <div
                key={lane.roman}
                className="grid grid-cols-[160px_repeat(4,1fr)] border-b border-ink/10 last:border-b-0"
              >
                <div className="flex items-center gap-3 px-4 py-6">
                  <span data-pop className="display font-semibold text-terracotta-300 text-[24px]">{lane.roman}</span>
                  <span className="text-[17px] text-ink/80">{lane.name}</span>
                </div>

                <div className="relative col-span-4 py-3">
                  <div className="pointer-events-none absolute inset-0 grid grid-cols-4">
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i} className="border-l border-ink/8 first:border-l-0" />
                    ))}
                  </div>

                  {laneBars.map((bar) => (
                    <div
                      key={bar.label}
                      className="relative mx-2 my-1.5 h-7"
                      style={{
                        marginLeft: `calc(${(bar.start / 4) * 100}% + 8px)`,
                        width: `calc(${(bar.span / 4) * 100}% - 16px)`,
                      }}
                    >
                      <div data-grow-x className={BAR_CLASSES[bar.tone]}>
                        <div className="flex h-full items-center truncate">{bar.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div data-anim className="mono mt-5 flex items-center gap-6 text-[12px] uppercase tracking-[0.2em] text-ink/50">
          <span className="flex items-center gap-2"><span className="inline-block h-2.5 w-3.5 bg-terracotta-300" /> Committed</span>
          <span className="flex items-center gap-2"><span className="inline-block h-2.5 w-3.5 bg-ink/80" /> In-flight</span>
          <span className="flex items-center gap-2"><span className="inline-block h-2.5 w-3.5 border border-ink/30" /> Exploratory</span>
        </div>
      </div>
    </SlideFit>
  );
}
