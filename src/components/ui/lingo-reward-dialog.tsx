import * as React from "react"
import { PartyPopper, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { LingoButton } from "@/components/ui/lingo-button"

export interface LingoRewardDialogProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean
  title?: string
  description?: string
  reward?: string
  onClose?: () => void
}

function LingoRewardDialog({
  open,
  title = "Quest complete!",
  description = "Nice work. Your progress was saved.",
  reward = "+20 XP",
  onClose,
  className,
  ...props
}: LingoRewardDialogProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[color-mix(in_oklch,var(--lingo-ink),transparent_45%)] p-4" role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lingo-reward-title"
        className={cn("relative w-full max-w-sm rounded-[2rem] border-2 border-b-4 border-[var(--lingo-green-shadow)] bg-white p-6 text-center text-[var(--lingo-ink)] shadow-xl", className)}
        {...props}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reward dialog"
          className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-[var(--lingo-muted)] transition hover:bg-[var(--lingo-surface-subtle)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[color-mix(in_oklch,var(--lingo-green),white_65%)]"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
        <div className="mx-auto grid size-20 place-items-center rounded-[1.75rem] border-2 border-[color-mix(in_oklch,var(--lingo-yellow),black_14%)] bg-[var(--lingo-yellow)]">
          <PartyPopper aria-hidden="true" className="size-10 text-[var(--lingo-ink)]" />
        </div>
        <h2 id="lingo-reward-title" className="mt-5 text-3xl font-black tracking-tight">{title}</h2>
        <p className="mt-2 text-sm font-semibold leading-relaxed text-[var(--lingo-muted)]">{description}</p>
        <div className="mx-auto mt-5 inline-flex rounded-full bg-[color-mix(in_oklch,var(--lingo-green),white_85%)] px-5 py-2 text-xl font-black text-[var(--lingo-green-shadow)]">
          {reward}
        </div>
        <LingoButton className="mt-6" fullWidth onClick={onClose}>Continue</LingoButton>
      </div>
    </div>
  )
}

export { LingoRewardDialog }
