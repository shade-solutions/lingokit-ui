import * as React from "react"
import { cn } from "@/lib/utils"

export interface LingoToggleProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  pressed?: boolean
  onPressedChange?: (pressed: boolean) => void
}

function LingoToggle({ pressed, onPressedChange, className, ...props }: LingoToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={pressed}
      onClick={() => onPressedChange?.(!pressed)}
      className={cn(
        "relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[color-mix(in_oklch,var(--lingo-blue),transparent_80%)] disabled:cursor-not-allowed disabled:opacity-50",
        pressed ? "bg-[var(--lingo-green)]" : "bg-[var(--lingo-border)]",
        className
      )}
      {...props}
    >
      <span
        className={cn(
          "pointer-events-none block h-6 w-6 rounded-full bg-white shadow-lg ring-0 transition-transform duration-200",
          pressed ? "translate-x-6" : "translate-x-0"
        )}
      />
    </button>
  )
}

export { LingoToggle }
