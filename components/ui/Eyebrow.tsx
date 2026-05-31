import { cn } from "@/lib/cn";

export function Eyebrow({
  children,
  className,
  accent,
}: {
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
}) {
  return (
    <span
      className={cn(
        "mono inline-flex items-center gap-2.5 text-[calc(12px*var(--scale-label))] uppercase tracking-[0.28em]",
        accent ? "text-terracotta-300" : "text-ink/50",
        className,
      )}
    >
      <span
        className={cn(
          "inline-block h-1.5 w-1.5",
          accent ? "bg-terracotta-300" : "bg-ink/40",
        )}
      />
      {children}
    </span>
  );
}
