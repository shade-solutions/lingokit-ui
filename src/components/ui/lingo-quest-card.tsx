import * as React from "react"
import { Gift, Sparkles } from "lucide-react"

import { cn } from "@/lib/utils"
import { LingoButton } from "@/components/ui/lingo-button"
import { LingoCard, LingoCardContent, LingoCardDescription, LingoCardFooter, LingoCardHeader, LingoCardTitle } from "@/components/ui/lingo-card"
import { LingoProgress } from "@/components/ui/lingo-progress"

export interface LingoQuestCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description?: string
  value: number
  max?: number
  reward?: string
  cta?: string
  completed?: boolean
  onCtaClick?: () => void
}

function LingoQuestCard({
  title,
  description,
  value,
  max = 100,
  reward = "+10 XP",
  cta = "Start",
  completed = value >= max,
  onCtaClick,
  className,
  ...props
}: LingoQuestCardProps) {
  return (
    <LingoCard className={cn("relative overflow-hidden", completed && "border-[var(--lingo-green-shadow)] bg-[color-mix(in_oklch,var(--lingo-green),white_90%)]", className)} {...props}>
      <div aria-hidden="true" className="absolute -right-8 -top-8 size-28 rounded-full bg-[color-mix(in_oklch,var(--lingo-yellow),white_20%)] opacity-50" />
      <LingoCardHeader className="relative">
        <div>
          <LingoCardTitle>{title}</LingoCardTitle>
          {description && <LingoCardDescription>{description}</LingoCardDescription>}
        </div>
        <div className="grid size-12 shrink-0 place-items-center rounded-2xl border-2 border-[color-mix(in_oklch,var(--lingo-yellow),black_14%)] bg-[var(--lingo-yellow)]">
          {completed ? <Sparkles aria-hidden="true" className="size-6 text-[var(--lingo-ink)]" /> : <Gift aria-hidden="true" className="size-6 text-[var(--lingo-ink)]" />}
        </div>
      </LingoCardHeader>
      <LingoCardContent className="relative">
        <LingoProgress value={value} max={max} helper={`${Math.min(value, max)} / ${max}`} segments={4} />
        <LingoCardFooter className="justify-between">
          <span className="rounded-full bg-[var(--lingo-surface-subtle)] px-3 py-1.5 text-sm font-black text-[var(--lingo-ink)]">{reward}</span>
          <LingoButton size="sm" variant={completed ? "secondary" : "primary"} onClick={onCtaClick}>
            {completed ? "Claim" : cta}
          </LingoButton>
        </LingoCardFooter>
      </LingoCardContent>
    </LingoCard>
  )
}

export { LingoQuestCard }
