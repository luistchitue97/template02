"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";
import type { CountSpec } from "@/lib/customize";

export function BusinessModelSlide() {
  return (
    <Slide label="Business Model">
      <SlideContent />
    </Slide>
  );
}

function formatCount(c: CountSpec) {
  return `${c.prefix ?? ""}${c.to.toFixed(c.decimals ?? 0)}${c.suffix ?? ""}`;
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.businessModel;

  return (
    <SlideFit>
      <div ref={root} className="w-[1280px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader
            number="07"
            kicker="Business Model"
            title={data.title}
            titleAccent={data.titleAccent}
            subtitle={data.subtitle}
          />
        </div>

        <div className="mt-12 grid grid-cols-[1.1fr_0.9fr] gap-12">
          {/* Revenue streams */}
          <div className="flex flex-col gap-px border border-ink/10 bg-ink/10">
            {data.streams.map((s, i) => (
              <div key={s.label} data-anim className="flex items-baseline gap-5 bg-cream-50 p-6">
                <span className="mono text-terracotta-300 text-[calc(14px*var(--scale-label))] tnum tracking-[0.1em]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-[calc(21px*var(--scale-subtitle))] leading-tight text-ink">{s.label}</h3>
                  <p className="text-[calc(17px*var(--scale-body))] leading-relaxed text-ink/60">{s.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Unit economics */}
          <div className="flex flex-col">
            <span data-anim className="mono text-[calc(12px*var(--scale-label))] uppercase tracking-[0.24em] text-ink/55">
              Unit economics
            </span>
            <div className="mt-5 grid grid-cols-2 gap-px border border-ink/10 bg-ink/10">
              {data.unitEconomics.map((u) => (
                <div key={u.label} data-anim className="flex flex-col gap-1.5 bg-cream-50 p-5">
                  <span className="mono text-[calc(11px*var(--scale-label))] uppercase tracking-[0.18em] text-ink/55">{u.label}</span>
                  <span
                    data-count={String(u.count.to)}
                    data-prefix={u.count.prefix ?? ""}
                    data-suffix={u.count.suffix ?? ""}
                    data-decimals={String(u.count.decimals ?? 0)}
                    className="display font-semibold text-[calc(40px*var(--scale-title))] leading-none text-terracotta-300 tnum"
                  >
                    {formatCount(u.count)}
                  </span>
                </div>
              ))}
            </div>
            <p data-anim className="mt-5 text-[calc(17px*var(--scale-body))] leading-relaxed text-ink/55">
              {data.note}
            </p>
          </div>
        </div>
      </div>
    </SlideFit>
  );
}
