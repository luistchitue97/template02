"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";

export function ProblemSlide() {
  return (
    <Slide label="The Problem">
      <SlideContent />
    </Slide>
  );
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.problem;
  const c = data.stat.count;

  return (
    <SlideFit>
      <div ref={root} className="w-[1280px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader
            number="02"
            kicker="Problem"
            title={data.title}
            titleAccent={data.titleAccent}
            subtitle={data.subtitle}
          />
        </div>

        <div className="mt-12 grid grid-cols-[1.35fr_0.9fr] gap-8">
          {/* Pain points */}
          <div className="grid grid-cols-1 gap-px border border-ink/10 bg-ink/10">
            {data.points.map((p, i) => (
              <div key={p.heading} data-anim className="flex gap-5 bg-cream-50 p-6">
                <span className="mono pt-1 text-terracotta-300 text-[calc(14px*var(--scale-label))] tnum tracking-[0.1em]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-[calc(22px*var(--scale-subtitle))] leading-tight text-ink">{p.heading}</h3>
                  <p className="text-[calc(17px*var(--scale-body))] leading-relaxed text-ink/60">{p.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Solid lime cost block */}
          <div data-anim className="flex flex-col justify-between bg-terracotta-300 p-8 text-cream">
            <span className="mono text-[calc(12px*var(--scale-label))] uppercase tracking-[0.26em] text-cream/70">
              The cost
            </span>
            <div>
              <div
                data-count={String(c.to)}
                data-prefix={c.prefix ?? ""}
                data-suffix={c.suffix ?? ""}
                data-decimals={String(c.decimals ?? 0)}
                className="display font-semibold text-[calc(140px*var(--scale-display))] leading-[0.82] tnum"
              >
                {`${c.prefix ?? ""}${c.to}${c.suffix ?? ""}`}
              </div>
              <p className="mt-4 max-w-[22ch] text-[calc(18px*var(--scale-body))] leading-snug text-cream/85">
                {data.stat.label}
              </p>
            </div>
          </div>
        </div>
      </div>
    </SlideFit>
  );
}
