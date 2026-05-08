import * as React from "react"
import { cn } from "@/lib/utils"

export interface LingoInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const LingoInput = React.forwardRef<HTMLInputElement, LingoInputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-2xl border-2 border-[var(--lingo-border)] bg-[var(--lingo-surface)] px-4 py-2 text-base font-semibold ring-offset-[var(--lingo-surface)] file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[var(--lingo-placeholder)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[color-mix(in_oklch,var(--lingo-blue),transparent_80%)] focus-visible:border-[var(--lingo-blue)] disabled:cursor-not-allowed disabled:opacity-50 transition-all",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
LingoInput.displayName = "LingoInput"

export { LingoInput }
