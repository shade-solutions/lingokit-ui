import * as React from "react"
import { Flame, ShieldCheck } from "lucide-react"

import { cn } from "@/lib/utils"

export interface LingoStreakProps extends React.HTMLAttributes<HTMLDivElement> {
  days: number
  freezeActive?: boolean
  label?: string
}

function LingoStreak({ days, freezeActive = false, label = "day streak", className, ...props }: LingoStreakProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 rounded-3xl border-2 border-b-4 bg-white px-4 py-3 text-[var(--lingo-ink)] shadow-sm",
        freezeActive ? "border-[var(--lingo-blue-shadow)]" : "border-[color-mix(in_oklch,var(--lingo-orange),black_14%)]",
        className
      )}
      {...props}
    >
      <div className={cn("grid size-11 place-items-center rounded-2xl", freezeActive ? "bg-[color-mix(in_oklch,var(--lingo-blue),white_82%)]" : "bg-[color-mix(in_oklch,var(--lingo-orange),white_78%)]")}>
        {freezeActive ? (
          <ShieldCheck aria-hidden="true" className="size-6 text-[var(--lingo-blue)]" />
        ) : (
          <Flame aria-hidden="true" className="size-6 fill-[var(--lingo-orange)] text-[var(--lingo-orange)]" />
        )}
      </div>
      <div className="leading-none">
        <div className="text-2xl font-black tracking-tight">{days}</div>
        <div className="mt-1 text-xs font-black uppercase tracking-wide text-[var(--lingo-muted)]">
          {freezeActive ? "streak frozen" : label}
        </div>
      </div>
    </div>
  )
}

export { LingoStreak }
