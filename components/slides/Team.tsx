"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";

export function TeamSlide() {
  return (
    <Slide label="Team">
      <SlideContent />
    </Slide>
  );
}

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .map((w) => w[0] ?? "")
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.team;

  return (
    <SlideFit>
      <div ref={root} className="w-[1280px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader
            number="09"
            kicker="Team"
            title={data.title}
            titleAccent={data.titleAccent}
            subtitle={data.subtitle}
          />
        </div>

        <div className="mt-12 grid grid-cols-4 gap-px border border-ink/10 bg-ink/10">
          {data.members.map((m) => (
            <div key={m.name} data-anim className="flex flex-col gap-4 bg-cream-50 p-6">
              <span
                data-pop
                className="mono grid h-14 w-14 place-items-center border border-terracotta-300/50 text-[calc(17px*var(--scale-label))] tracking-[0.05em] text-terracotta-300"
              >
                {initials(m.name)}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-[calc(21px*var(--scale-subtitle))] leading-tight text-ink">{m.name}</h3>
                <span className="mono text-[calc(12px*var(--scale-label))] uppercase tracking-[0.14em] text-terracotta-300">{m.role}</span>
              </div>
              <p className="text-[calc(16px*var(--scale-body))] leading-relaxed text-ink/60">{m.bio}</p>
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
