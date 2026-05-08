import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const lingoCardVariants = cva("rounded-3xl border-2 bg-[var(--lingo-surface)] text-[var(--lingo-ink)]", {
  variants: {
    variant: {
      raised: "border-[var(--lingo-border)] border-b-4 shadow-sm",
      soft: "border-transparent bg-[var(--lingo-soft)]",
      success: "border-[color-mix(in_oklch,var(--lingo-green),black_10%)] bg-[color-mix(in_oklch,var(--lingo-green),white_88%)]",
      info: "border-[color-mix(in_oklch,var(--lingo-blue),black_10%)] bg-[color-mix(in_oklch,var(--lingo-blue),white_88%)]",
      warning: "border-[color-mix(in_oklch,var(--lingo-yellow),black_14%)] bg-[color-mix(in_oklch,var(--lingo-yellow),white_72%)]"
    },
    padding: {
      none: "p-0",
      sm: "p-4",
      md: "p-5",
      lg: "p-6"
    }
  },
  defaultVariants: {
    variant: "raised",
    padding: "md"
  }
})

interface LingoCardProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof lingoCardVariants> {}

function LingoCard({ className, variant, padding, ...props }: LingoCardProps) {
  return <div className={cn(lingoCardVariants({ variant, padding, className }))} {...props} />
}

function LingoCardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mb-4 flex items-start justify-between gap-4", className)} {...props} />
}

function LingoCardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("text-xl font-black leading-tight tracking-tight text-[var(--lingo-ink)]", className)} {...props} />
}

function LingoCardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("mt-1 text-sm font-semibold leading-relaxed text-[var(--lingo-muted)]", className)} {...props} />
}

function LingoCardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("space-y-4", className)} {...props} />
}

function LingoCardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mt-5 flex items-center gap-3", className)} {...props} />
}

export {
  LingoCard,
  LingoCardHeader,
  LingoCardTitle,
  LingoCardDescription,
  LingoCardContent,
  LingoCardFooter,
  lingoCardVariants
}
