"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";

export function ProductSlide() {
  return (
    <Slide label="Product">
      <SlideContent />
    </Slide>
  );
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.product;

  return (
    <SlideFit>
      <div ref={root} className="w-[1280px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader
            number="05"
            kicker="Product"
            title={data.title}
            titleAccent={data.titleAccent}
            subtitle={data.subtitle}
          />
        </div>

        <div className="mt-12 grid grid-cols-2 gap-px border border-ink/10 bg-ink/10">
          {data.features.map((f) => (
            <div key={f.name} data-anim className="flex gap-5 bg-cream-50 p-7">
              <span data-pop className="mt-1.5 inline-block h-3 w-3 shrink-0 bg-terracotta-300" />
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[calc(22px*var(--scale-subtitle))] leading-tight text-ink">{f.name}</h3>
                <p className="text-[calc(17px*var(--scale-body))] leading-relaxed text-ink/60">{f.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div data-anim className="mono mt-6 flex items-center gap-3 text-[calc(13px*var(--scale-label))] uppercase tracking-[0.2em] text-ink/55">
          <span className="inline-block h-1.5 w-1.5 bg-terracotta-300" />
          {data.note}
        </div>
      </div>
    </SlideFit>
  );
}
