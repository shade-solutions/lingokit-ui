import * as React from "react"
import { MessageCircle } from "lucide-react"

import { cn } from "@/lib/utils"

export interface LingoCharacterBubbleProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string
  mood?: "happy" | "coach" | "warning" | "celebrate"
  avatar?: React.ReactNode
}

const moodClass = {
  happy: "bg-[color-mix(in_oklch,var(--lingo-green),white_88%)] border-[var(--lingo-green-shadow)]",
  coach: "bg-[color-mix(in_oklch,var(--lingo-blue),white_88%)] border-[var(--lingo-blue-shadow)]",
  warning: "bg-[color-mix(in_oklch,var(--lingo-yellow),white_72%)] border-[color-mix(in_oklch,var(--lingo-yellow),black_14%)]",
  celebrate: "bg-[color-mix(in_oklch,var(--lingo-purple),white_88%)] border-[color-mix(in_oklch,var(--lingo-purple),black_12%)]"
}

function LingoCharacterBubble({ name = "Coach", mood = "happy", avatar, className, children, ...props }: LingoCharacterBubbleProps) {
  return (
    <div className={cn("flex items-start gap-3", className)} {...props}>
      <div className="grid size-14 shrink-0 place-items-center rounded-3xl border-2 border-b-4 border-[var(--lingo-border)] bg-white text-[var(--lingo-ink)]">
        {avatar ?? <MessageCircle aria-hidden="true" className="size-7" />}
      </div>
      <div className={cn("relative rounded-3xl border-2 border-b-4 p-4 text-[var(--lingo-ink)]", moodClass[mood])}>
        <div className="absolute -left-2 top-5 size-4 rotate-45 border-b-2 border-l-2 bg-inherit" aria-hidden="true" />
        <div className="text-xs font-black uppercase tracking-wide text-[var(--lingo-muted)]">{name}</div>
        <div className="mt-1 text-sm font-bold leading-relaxed">{children}</div>
      </div>
    </div>
  )
}

export { LingoCharacterBubble }
