"use client";

import { useCustomize } from "./CustomizeProvider";
import {
  CountSpecEditor,
  FieldLabel,
  ListEditor,
  NumberField,
  Row,
  Section,
  SelectField,
  TextArea,
  TextField,
} from "./widgets";
import type {
  AskItem,
  BarTone,
  Feature,
  FundUse,
  Lane,
  Member,
  MarketSegment,
  PainPoint,
  Player,
  RevenueStream,
  RoadmapBar,
  SlidesConfig,
  SolutionStep,
  Tone,
  TractionMetric,
  UnitEconomic,
} from "@/lib/customize";

// ── helper hook so each editor is a one-liner ────────────────────────────

function useSliceUpdater<K extends keyof SlidesConfig>(key: K) {
  const { config, update } = useCustomize();
  const value = config.slides[key];
  const set = (patch: Partial<SlidesConfig[K]>) => {
    update({ slides: { [key]: { ...(value as object), ...patch } } as Partial<SlidesConfig> });
  };
  return [value, set] as const;
}

// Convert an array of numbers to a comma-separated string for editing, and
// back. Filters out NaN.
function numArrToStr(arr: number[]): string {
  return arr.join(", ");
}
function strToNumArr(s: string): number[] {
  return s
    .split(/[,\s]+/)
    .map((p) => Number.parseFloat(p))
    .filter((n) => Number.isFinite(n));
}

const TONE_OPTIONS: { value: Tone; label: string }[] = [
  { value: "up", label: "Up" },
  { value: "down", label: "Down" },
  { value: "neutral", label: "Neutral" },
];
const BAR_TONE_OPTIONS: { value: BarTone; label: string }[] = [
  { value: "committed",   label: "Committed" },
  { value: "in-flight",   label: "In-flight" },
  { value: "exploratory", label: "Exploratory" },
];
const SELF_OPTIONS: { value: "yes" | "no"; label: string }[] = [
  { value: "yes", label: "Us" },
  { value: "no", label: "Competitor" },
];

// Shared title block (title / accent / subtitle) used by most slides.
function TitleRows({
  title,
  titleAccent,
  subtitle,
  onTitle,
  onAccent,
  onSubtitle,
}: {
  title: string;
  titleAccent?: string;
  subtitle: string;
  onTitle: (v: string) => void;
  onAccent: (v: string) => void;
  onSubtitle: (v: string) => void;
}) {
  return (
    <>
      <Row label="Title">
        <TextField value={title} onChange={onTitle} />
      </Row>
      <Row label="Title accent" hint="Rendered in the accent color, after the title.">
        <TextField value={titleAccent ?? ""} onChange={onAccent} />
      </Row>
      <Row label="Subtitle">
        <TextArea value={subtitle} onChange={onSubtitle} />
      </Row>
    </>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 02 · Problem
// ════════════════════════════════════════════════════════════════════════

export function ProblemEditor() {
  const [d, set] = useSliceUpdater("problem");
  return (
    <Section id="problem" number="02" title="Slide 02 — Problem">
      <TitleRows
        title={d.title}
        titleAccent={d.titleAccent}
        subtitle={d.subtitle}
        onTitle={(v) => set({ title: v })}
        onAccent={(v) => set({ titleAccent: v })}
        onSubtitle={(v) => set({ subtitle: v })}
      />
      <Row label="Pain points">
        <ListEditor
          items={d.points}
          onChange={(points) => set({ points })}
          newItem={(): PainPoint => ({ heading: "New pain point", body: "" })}
          itemLabel={(it) => it.heading || "Pain point"}
          addLabel="Add pain point"
          renderItem={(p, upd) => (
            <>
              <FieldLabel label="Heading">
                <TextField value={p.heading} onChange={(v) => upd({ heading: v })} />
              </FieldLabel>
              <FieldLabel label="Body">
                <TextArea value={p.body} onChange={(v) => upd({ body: v })} rows={2} />
              </FieldLabel>
            </>
          )}
        />
      </Row>
      <Row label="Headline stat" hint="The large accent number on the right.">
        <div className="space-y-3">
          <CountSpecEditor value={d.stat.count} onChange={(count) => set({ stat: { ...d.stat, count } })} />
          <FieldLabel label="Caption">
            <TextField value={d.stat.label} onChange={(v) => set({ stat: { ...d.stat, label: v } })} />
          </FieldLabel>
        </div>
      </Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 03 · Solution
// ════════════════════════════════════════════════════════════════════════

export function SolutionEditor() {
  const [d, set] = useSliceUpdater("solution");
  return (
    <Section id="solution" number="03" title="Slide 03 — Solution">
      <TitleRows
        title={d.title}
        titleAccent={d.titleAccent}
        subtitle={d.subtitle}
        onTitle={(v) => set({ title: v })}
        onAccent={(v) => set({ titleAccent: v })}
        onSubtitle={(v) => set({ subtitle: v })}
      />
      <Row label="Steps">
        <ListEditor
          items={d.steps}
          onChange={(steps) => set({ steps })}
          newItem={(): SolutionStep => ({ roman: "IV", name: "Step", promise: "", body: "" })}
          itemLabel={(it) => `${it.roman} · ${it.name}`}
          addLabel="Add step"
          renderItem={(s, upd) => (
            <>
              <div className="grid grid-cols-2 gap-3">
                <FieldLabel label="Numeral">
                  <TextField value={s.roman} onChange={(v) => upd({ roman: v })} />
                </FieldLabel>
                <FieldLabel label="Name">
                  <TextField value={s.name} onChange={(v) => upd({ name: v })} />
                </FieldLabel>
              </div>
              <FieldLabel label="Promise">
                <TextField value={s.promise} onChange={(v) => upd({ promise: v })} />
              </FieldLabel>
              <FieldLabel label="Body">
                <TextArea value={s.body} onChange={(v) => upd({ body: v })} rows={2} />
              </FieldLabel>
            </>
          )}
        />
      </Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 04 · Market
// ════════════════════════════════════════════════════════════════════════

export function MarketEditor() {
  const [d, set] = useSliceUpdater("market");
  return (
    <Section id="market" number="04" title="Slide 04 — Market">
      <TitleRows
        title={d.title}
        titleAccent={d.titleAccent}
        subtitle={d.subtitle}
        onTitle={(v) => set({ title: v })}
        onAccent={(v) => set({ titleAccent: v })}
        onSubtitle={(v) => set({ subtitle: v })}
      />
      <Row label="Segments" hint="Bar width is the % field (relative to TAM).">
        <ListEditor
          items={d.segments}
          onChange={(segments) => set({ segments })}
          newItem={(): MarketSegment => ({ key: `seg-${Date.now()}`, label: "Segment", count: { to: 0, prefix: "$", suffix: "B", decimals: 1 }, pct: 20, body: "" })}
          itemLabel={(it) => it.label || "Segment"}
          addLabel="Add segment"
          renderItem={(s, upd) => (
            <>
              <FieldLabel label="Label">
                <TextField value={s.label} onChange={(v) => upd({ label: v })} />
              </FieldLabel>
              <CountSpecEditor value={s.count} onChange={(count) => upd({ count })} />
              <div className="grid grid-cols-[120px_1fr] gap-3">
                <FieldLabel label="Bar %">
                  <NumberField value={s.pct} onChange={(n) => upd({ pct: n })} min={0} max={100} />
                </FieldLabel>
                <FieldLabel label="Body">
                  <TextArea value={s.body} onChange={(v) => upd({ body: v })} rows={2} />
                </FieldLabel>
              </div>
            </>
          )}
        />
      </Row>
      <Row label="Insight">
        <TextArea value={d.insight} onChange={(v) => set({ insight: v })} />
      </Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 05 · Product
// ════════════════════════════════════════════════════════════════════════

export function ProductEditor() {
  const [d, set] = useSliceUpdater("product");
  return (
    <Section id="product" number="05" title="Slide 05 — Product">
      <TitleRows
        title={d.title}
        titleAccent={d.titleAccent}
        subtitle={d.subtitle}
        onTitle={(v) => set({ title: v })}
        onAccent={(v) => set({ titleAccent: v })}
        onSubtitle={(v) => set({ subtitle: v })}
      />
      <Row label="Features">
        <ListEditor
          items={d.features}
          onChange={(features) => set({ features })}
          newItem={(): Feature => ({ name: "New feature", body: "" })}
          itemLabel={(it) => it.name || "Feature"}
          addLabel="Add feature"
          renderItem={(f, upd) => (
            <>
              <FieldLabel label="Name">
                <TextField value={f.name} onChange={(v) => upd({ name: v })} />
              </FieldLabel>
              <FieldLabel label="Body">
                <TextArea value={f.body} onChange={(v) => upd({ body: v })} rows={2} />
              </FieldLabel>
            </>
          )}
        />
      </Row>
      <Row label="Footnote" hint="Trust / proof line under the grid.">
        <TextField value={d.note} onChange={(v) => set({ note: v })} />
      </Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 06 · Traction
// ════════════════════════════════════════════════════════════════════════

export function TractionEditor() {
  const [d, set] = useSliceUpdater("traction");
  return (
    <Section id="traction" number="06" title="Slide 06 — Traction">
      <TitleRows
        title={d.title}
        titleAccent={d.titleAccent}
        subtitle={d.subtitle}
        onTitle={(v) => set({ title: v })}
        onAccent={(v) => set({ titleAccent: v })}
        onSubtitle={(v) => set({ subtitle: v })}
      />
      <Row label="Metrics">
        <ListEditor
          items={d.metrics}
          onChange={(metrics) => set({ metrics })}
          newItem={(): TractionMetric => ({ label: "New metric", value: "0", target: "", count: { to: 0 }, series: [1, 2, 3], tone: "up" })}
          itemLabel={(it) => it.label || "Metric"}
          addLabel="Add metric"
          renderItem={(m, upd) => (
            <>
              <div className="grid grid-cols-3 gap-3">
                <FieldLabel label="Label">
                  <TextField value={m.label} onChange={(v) => upd({ label: v })} />
                </FieldLabel>
                <FieldLabel label="Display value">
                  <TextField value={m.value} onChange={(v) => upd({ value: v })} />
                </FieldLabel>
                <FieldLabel label="Target">
                  <TextField value={m.target} onChange={(v) => upd({ target: v })} />
                </FieldLabel>
              </div>
              <CountSpecEditor value={m.count} onChange={(count) => upd({ count })} />
              <div className="grid grid-cols-[1fr_160px] gap-3">
                <FieldLabel label="Sparkline series (comma-separated)">
                  <TextField value={numArrToStr(m.series)} onChange={(v) => upd({ series: strToNumArr(v) })} />
                </FieldLabel>
                <FieldLabel label="Trend tone">
                  <SelectField value={m.tone} onChange={(tone) => upd({ tone })} options={TONE_OPTIONS} />
                </FieldLabel>
              </div>
            </>
          )}
        />
      </Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 07 · Business Model
// ════════════════════════════════════════════════════════════════════════

export function BusinessModelEditor() {
  const [d, set] = useSliceUpdater("businessModel");
  return (
    <Section id="model" number="07" title="Slide 07 — Business model">
      <TitleRows
        title={d.title}
        titleAccent={d.titleAccent}
        subtitle={d.subtitle}
        onTitle={(v) => set({ title: v })}
        onAccent={(v) => set({ titleAccent: v })}
        onSubtitle={(v) => set({ subtitle: v })}
      />
      <Row label="Revenue streams">
        <ListEditor
          items={d.streams}
          onChange={(streams) => set({ streams })}
          newItem={(): RevenueStream => ({ label: "New stream", body: "" })}
          itemLabel={(it) => it.label || "Stream"}
          addLabel="Add stream"
          renderItem={(s, upd) => (
            <>
              <FieldLabel label="Label">
                <TextField value={s.label} onChange={(v) => upd({ label: v })} />
              </FieldLabel>
              <FieldLabel label="Body">
                <TextArea value={s.body} onChange={(v) => upd({ body: v })} rows={2} />
              </FieldLabel>
            </>
          )}
        />
      </Row>
      <Row label="Unit economics">
        <ListEditor
          items={d.unitEconomics}
          onChange={(unitEconomics) => set({ unitEconomics })}
          newItem={(): UnitEconomic => ({ label: "Metric", value: "0", count: { to: 0 } })}
          itemLabel={(it) => it.label || "Metric"}
          addLabel="Add metric"
          renderItem={(u, upd) => (
            <>
              <div className="grid grid-cols-2 gap-3">
                <FieldLabel label="Label">
                  <TextField value={u.label} onChange={(v) => upd({ label: v })} />
                </FieldLabel>
                <FieldLabel label="Display value">
                  <TextField value={u.value} onChange={(v) => upd({ value: v })} />
                </FieldLabel>
              </div>
              <CountSpecEditor value={u.count} onChange={(count) => upd({ count })} />
            </>
          )}
        />
      </Row>
      <Row label="Note">
        <TextArea value={d.note} onChange={(v) => set({ note: v })} />
      </Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 08 · Competition
// ════════════════════════════════════════════════════════════════════════

export function CompetitionEditor() {
  const [d, set] = useSliceUpdater("competition");
  return (
    <Section id="competition" number="08" title="Slide 08 — Competition">
      <TitleRows
        title={d.title}
        titleAccent={d.titleAccent}
        subtitle={d.subtitle}
        onTitle={(v) => set({ title: v })}
        onAccent={(v) => set({ titleAccent: v })}
        onSubtitle={(v) => set({ subtitle: v })}
      />
      <Row label="Axis labels">
        <div className="grid grid-cols-2 gap-3">
          <FieldLabel label="X · left">
            <TextField value={d.axisXLeft} onChange={(v) => set({ axisXLeft: v })} />
          </FieldLabel>
          <FieldLabel label="X · right">
            <TextField value={d.axisXRight} onChange={(v) => set({ axisXRight: v })} />
          </FieldLabel>
          <FieldLabel label="Y · top">
            <TextField value={d.axisYTop} onChange={(v) => set({ axisYTop: v })} />
          </FieldLabel>
          <FieldLabel label="Y · bottom">
            <TextField value={d.axisYBottom} onChange={(v) => set({ axisYBottom: v })} />
          </FieldLabel>
        </div>
      </Row>
      <Row label="Players" hint="x / y are 0–1 positions; size is the dot diameter in px.">
        <ListEditor
          items={d.players}
          onChange={(players) => set({ players })}
          newItem={(): Player => ({ name: "Competitor", x: 0.5, y: 0.5, size: 16 })}
          itemLabel={(it) => it.name || "Player"}
          addLabel="Add player"
          renderItem={(p, upd) => (
            <>
              <FieldLabel label="Name">
                <TextField value={p.name} onChange={(v) => upd({ name: v })} />
              </FieldLabel>
              <div className="grid grid-cols-3 gap-3">
                <FieldLabel small label="X (0–1)">
                  <NumberField value={p.x} onChange={(n) => upd({ x: n })} step={0.05} min={0} max={1} />
                </FieldLabel>
                <FieldLabel small label="Y (0–1)">
                  <NumberField value={p.y} onChange={(n) => upd({ y: n })} step={0.05} min={0} max={1} />
                </FieldLabel>
                <FieldLabel small label="Size (px)">
                  <NumberField value={p.size} onChange={(n) => upd({ size: n })} step={2} min={6} max={48} />
                </FieldLabel>
              </div>
              <FieldLabel label="Role">
                <SelectField
                  value={p.self ? "yes" : "no"}
                  onChange={(v) => upd({ self: v === "yes" })}
                  options={SELF_OPTIONS}
                />
              </FieldLabel>
            </>
          )}
        />
      </Row>
      <Row label="Why we win" hint="One reason per line.">
        <TextArea
          value={d.edges.join("\n")}
          onChange={(v) => set({ edges: v.split("\n").map((s) => s.trim()).filter(Boolean) })}
          rows={4}
        />
      </Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 09 · Team
// ════════════════════════════════════════════════════════════════════════

export function TeamEditor() {
  const [d, set] = useSliceUpdater("team");
  return (
    <Section id="team" number="09" title="Slide 09 — Team">
      <TitleRows
        title={d.title}
        titleAccent={d.titleAccent}
        subtitle={d.subtitle}
        onTitle={(v) => set({ title: v })}
        onAccent={(v) => set({ titleAccent: v })}
        onSubtitle={(v) => set({ subtitle: v })}
      />
      <Row label="Members">
        <ListEditor
          items={d.members}
          onChange={(members) => set({ members })}
          newItem={(): Member => ({ name: "New member", role: "", bio: "" })}
          itemLabel={(it) => it.name || "Member"}
          addLabel="Add member"
          renderItem={(m, upd) => (
            <>
              <div className="grid grid-cols-2 gap-3">
                <FieldLabel label="Name">
                  <TextField value={m.name} onChange={(v) => upd({ name: v })} />
                </FieldLabel>
                <FieldLabel label="Role">
                  <TextField value={m.role} onChange={(v) => upd({ role: v })} />
                </FieldLabel>
              </div>
              <FieldLabel label="Bio">
                <TextArea value={m.bio} onChange={(v) => upd({ bio: v })} rows={2} />
              </FieldLabel>
            </>
          )}
        />
      </Row>
      <Row label="Footnote">
        <TextField value={d.note} onChange={(v) => set({ note: v })} />
      </Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 10 · Roadmap
// ════════════════════════════════════════════════════════════════════════

export function RoadmapEditor() {
  const [d, set] = useSliceUpdater("roadmap");
  return (
    <Section id="roadmap" number="10" title="Slide 10 — Roadmap">
      <TitleRows
        title={d.title}
        titleAccent={d.titleAccent}
        subtitle={d.subtitle}
        onTitle={(v) => set({ title: v })}
        onAccent={(v) => set({ titleAccent: v })}
        onSubtitle={(v) => set({ subtitle: v })}
      />
      <Row label="Column labels" hint="Four labels, comma-separated.">
        <TextField
          value={d.columns.join(", ")}
          onChange={(v) => set({ columns: v.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 4) })}
        />
      </Row>
      <Row label="Lanes">
        <ListEditor
          items={d.lanes}
          onChange={(lanes) => set({ lanes })}
          newItem={(): Lane => ({ roman: "IV", name: "Lane" })}
          itemLabel={(it) => `${it.roman} · ${it.name}`}
          addLabel="Add lane"
          renderItem={(l, upd) => (
            <div className="grid grid-cols-2 gap-3">
              <FieldLabel label="Numeral">
                <TextField value={l.roman} onChange={(v) => upd({ roman: v })} />
              </FieldLabel>
              <FieldLabel label="Name">
                <TextField value={l.name} onChange={(v) => upd({ name: v })} />
              </FieldLabel>
            </div>
          )}
        />
      </Row>
      <Row label="Bars" hint="start / span are on a 0–4 quarter scale.">
        <ListEditor
          items={d.bars}
          onChange={(bars) => set({ bars })}
          newItem={(): RoadmapBar => ({ laneRoman: "I", label: "Milestone", start: 0, span: 1, tone: "committed" })}
          itemLabel={(it) => it.label || "Bar"}
          addLabel="Add bar"
          renderItem={(b, upd) => (
            <>
              <div className="grid grid-cols-[100px_1fr] gap-3">
                <FieldLabel small label="Lane #">
                  <TextField value={b.laneRoman} onChange={(v) => upd({ laneRoman: v })} />
                </FieldLabel>
                <FieldLabel label="Label">
                  <TextField value={b.label} onChange={(v) => upd({ label: v })} />
                </FieldLabel>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <FieldLabel small label="Start (0–4)">
                  <NumberField value={b.start} onChange={(n) => upd({ start: n })} step={0.5} min={0} max={4} />
                </FieldLabel>
                <FieldLabel small label="Span">
                  <NumberField value={b.span} onChange={(n) => upd({ span: n })} step={0.5} min={0.5} max={4} />
                </FieldLabel>
                <FieldLabel small label="Tone">
                  <SelectField value={b.tone} onChange={(tone) => upd({ tone })} options={BAR_TONE_OPTIONS} />
                </FieldLabel>
              </div>
            </>
          )}
        />
      </Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 11 · Ask
// ════════════════════════════════════════════════════════════════════════

export function AskEditor() {
  const [d, set] = useSliceUpdater("ask");
  return (
    <Section id="ask" number="11" title="Slide 11 — The ask">
      <TitleRows
        title={d.title}
        titleAccent={d.titleAccent}
        subtitle={d.subtitle}
        onTitle={(v) => set({ title: v })}
        onAccent={(v) => set({ titleAccent: v })}
        onSubtitle={(v) => set({ subtitle: v })}
      />
      <Row label="Raise figure" hint="Display text + the count-up spec for the big number.">
        <div className="space-y-3">
          <FieldLabel label="Display amount">
            <TextField value={d.raiseAmount} onChange={(v) => set({ raiseAmount: v })} />
          </FieldLabel>
          <CountSpecEditor value={d.raiseCount} onChange={(raiseCount) => set({ raiseCount })} />
        </div>
      </Row>
      <Row label="Use of funds" hint="% values drive the allocation bar; color is a Tailwind bg-* class.">
        <ListEditor
          items={d.useOfFunds}
          onChange={(useOfFunds) => set({ useOfFunds })}
          newItem={(): FundUse => ({ label: "Category", pct: 10, color: "bg-ink/40" })}
          itemLabel={(it) => it.label || "Category"}
          addLabel="Add category"
          renderItem={(u, upd) => (
            <div className="grid grid-cols-[1fr_90px_1fr] gap-3">
              <FieldLabel label="Label">
                <TextField value={u.label} onChange={(v) => upd({ label: v })} />
              </FieldLabel>
              <FieldLabel small label="%">
                <NumberField value={u.pct} onChange={(n) => upd({ pct: n })} min={0} max={100} />
              </FieldLabel>
              <FieldLabel small label="Color (bg-* class)">
                <TextField value={u.color} onChange={(v) => upd({ color: v })} />
              </FieldLabel>
            </div>
          )}
        />
      </Row>
      <Row label="Asks">
        <ListEditor
          items={d.asks}
          onChange={(asks) => set({ asks })}
          newItem={(): AskItem => ({ n: "04", title: "New ask", body: "" })}
          itemLabel={(it) => it.title || "Ask"}
          addLabel="Add ask"
          renderItem={(a, upd) => (
            <>
              <div className="grid grid-cols-[80px_1fr] gap-3">
                <FieldLabel small label="No.">
                  <TextField value={a.n} onChange={(v) => upd({ n: v })} />
                </FieldLabel>
                <FieldLabel label="Title">
                  <TextField value={a.title} onChange={(v) => upd({ title: v })} />
                </FieldLabel>
              </div>
              <FieldLabel label="Body">
                <TextArea value={a.body} onChange={(v) => upd({ body: v })} rows={2} />
              </FieldLabel>
            </>
          )}
        />
      </Row>
      <Row label="Closing note">
        <TextField value={d.closingNote} onChange={(v) => set({ closingNote: v })} />
      </Row>
    </Section>
  );
}
