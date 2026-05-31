"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";

export function SolutionSlide() {
  return (
    <Slide label="The Solution">
      <SlideContent />
    </Slide>
  );
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.solution;

  return (
    <SlideFit>
      <div ref={root} className="w-[1280px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader
            number="03"
            kicker="Solution"
            title={data.title}
            titleAccent={data.titleAccent}
            subtitle={data.subtitle}
          />
        </div>

        <div className="mt-14 grid grid-cols-3 gap-px border border-ink/10 bg-ink/10">
          {data.steps.map((s) => (
            <div key={s.roman} data-anim className="flex flex-col gap-5 bg-cream-50 p-7">
              <div data-draw className="h-0.5 w-10 bg-terracotta-300" style={{ transformOrigin: "left center" }} />
              <div className="flex items-baseline justify-between">
                <span className="display font-semibold text-terracotta-300 text-[calc(46px*var(--scale-title))] leading-none tnum">
                  {s.roman}
                </span>
                <span className="mono text-[calc(12px*var(--scale-label))] uppercase tracking-[0.24em] text-ink/55">
                  {s.name}
                </span>
              </div>
              <h3 className="display text-[calc(30px*var(--scale-title))] font-medium leading-[1.05] text-ink">{s.promise}</h3>
              <p className="text-[calc(17px*var(--scale-body))] leading-relaxed text-ink/60">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideFit>
  );
}
