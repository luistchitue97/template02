export function SlideHeader({
  number,
  kicker,
  title,
  titleAccent,
  subtitle,
}: {
  number: string;
  kicker: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
}) {
  return (
    <header className="flex flex-col gap-5">
      <div className="mono flex items-center gap-3 text-[calc(12px*var(--scale-label))] uppercase tracking-[0.3em]">
        <span className="text-terracotta-300">{number}</span>
        <span className="text-ink/25">/</span>
        <span className="text-ink/55">{kicker}</span>
      </div>
      <h2 className="display whitespace-pre-line text-[calc(82px*var(--scale-title))] font-semibold leading-[0.98] tracking-tightest-display text-ink">
        {title}
        {titleAccent ? (
          <>
            {" "}
            <span className="text-terracotta-300">{titleAccent}</span>
          </>
        ) : null}
      </h2>
      {subtitle ? (
        <p className="max-w-[62ch] text-[calc(21px*var(--scale-subtitle))] leading-snug text-ink/60">{subtitle}</p>
      ) : null}
    </header>
  );
}
