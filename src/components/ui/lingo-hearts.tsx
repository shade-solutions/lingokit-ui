import * as React from "react"
import { Heart } from "lucide-react"

import { cn } from "@/lib/utils"

export interface LingoHeartsProps extends React.HTMLAttributes<HTMLDivElement> {
  current: number
  total?: number
  compact?: boolean
}

function LingoHearts({ current, total = 5, compact = false, className, ...props }: LingoHeartsProps) {
  const safeTotal = Math.max(total, 0)
  const safeCurrent = Math.min(Math.max(current, 0), safeTotal)

  return (
    <div
      aria-label={`${safeCurrent} of ${safeTotal} hearts remaining`}
      className={cn("inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--lingo-border)] bg-white px-3 py-2", className)}
      {...props}
    >
      {Array.from({ length: safeTotal }).map((_, index) => {
        const active = index < safeCurrent
        return (
          <Heart
            key={index}
            aria-hidden="true"
            className={cn(
              compact ? "size-4" : "size-5",
              active ? "fill-[var(--lingo-red)] text-[var(--lingo-red)]" : "fill-[var(--lingo-border)] text-[var(--lingo-border)]"
            )}
          />
        )
      })}
      <span className="sr-only">{safeCurrent} hearts left</span>
    </div>
  )
}

export { LingoHearts }
