"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";

export function CompetitionSlide() {
  return (
    <Slide label="Competition">
      <SlideContent />
    </Slide>
  );
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.competition;

  return (
    <SlideFit>
      <div ref={root} className="w-[1280px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader
            number="08"
            kicker="Competition"
            title={data.title}
            titleAccent={data.titleAccent}
            subtitle={data.subtitle}
          />
        </div>

        <div className="mt-12 grid grid-cols-[1.1fr_0.9fr] gap-12">
          {/* Positioning matrix */}
          <div data-anim className="relative aspect-[4/3] border border-ink/15 bg-cream-50">
            <div className="pointer-events-none absolute inset-0">
              <div data-grow-y className="absolute left-1/2 top-0 h-full w-px bg-ink/12" style={{ transformOrigin: "top center" }} />
              <div data-grow-x className="absolute left-0 top-1/2 h-px w-full bg-ink/12" />
              <span className="mono absolute left-1/2 top-3 -translate-x-1/2 text-[12px] uppercase tracking-[0.22em] text-ink/45">{data.axisYTop}</span>
              <span className="mono absolute left-1/2 bottom-3 -translate-x-1/2 text-[12px] uppercase tracking-[0.22em] text-ink/45">{data.axisYBottom}</span>
              <span className="mono absolute left-3 top-1/2 -translate-y-1/2 text-[12px] uppercase tracking-[0.22em] text-ink/45">{data.axisXLeft}</span>
              <span className="mono absolute right-3 top-1/2 -translate-y-1/2 text-[12px] uppercase tracking-[0.22em] text-ink/45">{data.axisXRight}</span>
            </div>
            {data.players.map((p) => (
              <div
                key={p.name}
                className="absolute"
                style={{
                  left: `${p.x * 100}%`,
                  top: `${(1 - p.y) * 100}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div
                  data-pop
                  className={p.self ? "bg-terracotta-300" : "rounded-full bg-ink/25"}
                  style={{
                    width: p.size,
                    height: p.size,
                    boxShadow: p.self ? "0 0 0 8px rgba(198,242,78,0.14)" : undefined,
                  }}
                />
                {p.self ? (
                  <div
                    data-pulse
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-terracotta-300/30"
                    style={{ width: p.size * 2.2, height: p.size * 2.2 }}
                    aria-hidden
                  />
                ) : null}
                <div
                  data-anim
                  className={p.self
                    ? "mono mt-2 whitespace-nowrap text-[13px] tracking-[0.08em] text-ink"
                    : "mono mt-2 whitespace-nowrap text-[12px] tracking-[0.08em] text-ink/55"}
                >
                  {p.name}
                </div>
              </div>
            ))}
          </div>

          {/* Why we win */}
          <div className="flex flex-col justify-center">
            <span data-anim className="mono text-[calc(12px*var(--scale-label))] uppercase tracking-[0.26em] text-terracotta-300">
              Why we win
            </span>
            <ul className="mt-6 flex flex-col gap-5">
              {data.edges.map((e) => (
                <li key={e} data-anim className="flex gap-4">
                  <span data-pop className="mt-2 inline-block h-2.5 w-2.5 shrink-0 bg-terracotta-300" />
                  <span className="text-[calc(20px*var(--scale-body))] leading-snug text-ink/80">{e}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SlideFit>
  );
}
