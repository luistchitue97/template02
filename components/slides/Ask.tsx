"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";
import type { CountSpec } from "@/lib/customize";

function formatCount(c: CountSpec) {
  return `${c.prefix ?? ""}${c.to.toFixed(c.decimals ?? 0)}${c.suffix ?? ""}`;
}

export function AskSlide() {
  return (
    <Slide label="The Ask">
      <SlideContent />
    </Slide>
  );
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.ask;

  return (
    <SlideFit>
      <div ref={root} className="w-[1280px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader
            number="11"
            kicker="The Ask"
            title={data.title}
            titleAccent={data.titleAccent}
            subtitle={data.subtitle}
          />
        </div>

        <div className="mt-12 grid grid-cols-[0.85fr_1.15fr] gap-12">
          {/* Use of funds */}
          <div>
            <div
              data-count={String(data.raiseCount.to)}
              data-prefix={data.raiseCount.prefix ?? ""}
              data-suffix={data.raiseCount.suffix ?? ""}
              data-decimals={String(data.raiseCount.decimals ?? 0)}
              className="display font-semibold text-terracotta-300 text-[calc(76px*var(--scale-display))] leading-none tnum"
            >
              {formatCount(data.raiseCount)}
            </div>
            <span data-anim className="mono mt-3 block text-[calc(12px*var(--scale-label))] uppercase tracking-[0.24em] text-ink/55">
              Use of funds
            </span>

            {/* Allocation bar */}
            <div data-anim className="mt-5 flex h-4 w-full overflow-hidden">
              {data.useOfFunds.map((u) => (
                <div
                  key={u.label}
                  data-grow-x
                  className={`${u.color} h-full`}
                  style={{ width: `${u.pct}%`, transformOrigin: "left center" }}
                />
              ))}
            </div>

            <ul className="mt-6 flex flex-col gap-3">
              {data.useOfFunds.map((u) => (
                <li key={u.label} data-anim className="mono flex items-center justify-between text-[calc(15px*var(--scale-body))] uppercase tracking-[0.1em] text-ink/65">
                  <span className="flex items-center gap-3">
                    <span className={`${u.color} inline-block h-2.5 w-2.5`} />
                    {u.label}
                  </span>
                  <span className="tnum text-ink/85">{u.pct}%</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Asks */}
          <div className="flex flex-col gap-px border border-ink/10 bg-ink/10">
            {data.asks.map((a) => (
              <div key={a.n} data-anim className="flex gap-5 bg-cream-50 p-6">
                <span className="mono pt-1 text-terracotta-300 text-[calc(14px*var(--scale-label))] tnum tracking-[0.1em]">{a.n}</span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-[calc(22px*var(--scale-subtitle))] leading-tight text-ink">{a.title}</h3>
                  <p className="text-[calc(17px*var(--scale-body))] leading-relaxed text-ink/60">{a.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div data-anim className="mt-10">
          <div data-draw className="mb-5 h-px w-full bg-ink/15" style={{ transformOrigin: "left center" }} />
          <span className="display text-[calc(34px*var(--scale-title))] font-medium leading-none text-terracotta-300">{data.closingNote}</span>
        </div>
      </div>
    </SlideFit>
  );
}
