import * as React from "react"

import { cn } from "@/lib/utils"

export interface LingoProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  label?: string
  helper?: string
  showValue?: boolean
  segments?: number
  tone?: "green" | "blue" | "yellow" | "red" | "purple"
}

const toneMap = {
  green: "bg-[var(--lingo-green)]",
  blue: "bg-[var(--lingo-blue)]",
  yellow: "bg-[var(--lingo-yellow)]",
  red: "bg-[var(--lingo-red)]",
  purple: "bg-[var(--lingo-purple)]"
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function LingoProgress({
  value,
  max = 100,
  label,
  helper,
  showValue = true,
  segments,
  tone = "green",
  className,
  ...props
}: LingoProgressProps) {
  const percent = max <= 0 ? 0 : clamp((value / max) * 100, 0, 100)

  return (
    <div className={cn("space-y-2", className)} {...props}>
      {(label || helper || showValue) && (
        <div className="flex items-end justify-between gap-3">
          <div>
            {label && <div className="text-sm font-black uppercase tracking-wide text-[var(--lingo-ink)]">{label}</div>}
            {helper && <div className="text-xs font-bold text-[var(--lingo-muted)]">{helper}</div>}
          </div>
          {showValue && (
            <div className="rounded-full bg-[var(--lingo-surface-subtle)] px-2.5 py-1 text-xs font-black text-[var(--lingo-ink)]">
              {Math.round(percent)}%
            </div>
          )}
        </div>
      )}
      <div
        aria-label={label ?? "Progress"}
        aria-valuemax={max}
        aria-valuemin={0}
        aria-valuenow={clamp(value, 0, max)}
        role="progressbar"
        className="relative h-5 overflow-hidden rounded-full border-2 border-[var(--lingo-border)] bg-white"
      >
        <div
          className={cn("h-full rounded-full transition-all duration-300", toneMap[tone])}
          style={{ width: `${percent}%` }}
        />
        {segments && segments > 1 && (
          <div className="pointer-events-none absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${segments}, minmax(0, 1fr))` }}>
            {Array.from({ length: segments - 1 }).map((_, index) => (
              <span key={index} className="border-r-2 border-white/70" />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export { LingoProgress }
