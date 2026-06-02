"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";
import type { CountSpec, Tone } from "@/lib/customize";

function formatCount(c: CountSpec) {
  return `${c.prefix ?? ""}${c.to.toFixed(c.decimals ?? 0)}${c.suffix ?? ""}`;
}

function Spark({ series, tone }: { series: number[]; tone: Tone }) {
  const w = 110;
  const h = 32;
  if (series.length < 2) {
    return <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} />;
  }
  const min = Math.min(...series);
  const max = Math.max(...series);
  const range = max - min || 1;
  const pts = series
    .map((v, i) => {
      const x = (i / (series.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  // Inline style (not the `stroke` attribute) so the CSS variables resolve —
  // lets the spark recolor when the user switches tone or accent.
  const strokeColor =
    tone === "up"
      ? "rgb(var(--accent-rgb))"
      : tone === "down"
      ? "rgb(var(--ink-rgb) / 0.45)"
      : "rgb(var(--ink-rgb))";
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <polyline
        data-path
        fill="none"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
        style={{ stroke: strokeColor }}
      />
    </svg>
  );
}

export function TractionSlide() {
  return (
    <Slide label="Traction">
      <SlideContent />
    </Slide>
  );
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.traction;
  return (
    <SlideFit>
      <div ref={root} className="w-[1280px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader
            number="06"
            kicker="Traction"
            title={data.title}
            titleAccent={data.titleAccent}
            subtitle={data.subtitle}
          />
        </div>

        <div className="mt-12 grid grid-cols-4 gap-px border border-ink/10 bg-ink/10">
          {data.metrics.map((k) => (
            <div
              key={k.label}
              data-anim
              className="flex flex-col gap-3 bg-cream-50 p-6"
            >
              <span className="mono text-[calc(12px*var(--scale-label))] uppercase tracking-[0.18em] text-ink/55">{k.label}</span>
              <div className="flex items-baseline justify-between">
                <span
                  className="display font-semibold text-[calc(40px*var(--scale-title))] leading-none text-ink tnum"
                  data-count={String(k.count.to)}
                  data-prefix={k.count.prefix ?? ""}
                  data-suffix={k.count.suffix ?? ""}
                  data-decimals={String(k.count.decimals ?? 0)}
                >
                  {formatCount(k.count)}
                </span>
                <span className="mono text-[calc(13px*var(--scale-label))] tnum text-terracotta-300">{k.target}</span>
              </div>
              <Spark series={k.series} tone={k.tone} />
            </div>
          ))}
        </div>
      </div>
    </SlideFit>
  );
}
