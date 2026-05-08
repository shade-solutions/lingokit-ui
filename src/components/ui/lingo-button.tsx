import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const lingoButtonVariants = cva(
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-2xl border-2 border-b-4 font-extrabold tracking-tight transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[color-mix(in_oklch,var(--lingo-green),white_65%)] disabled:pointer-events-none disabled:opacity-50 active:translate-y-1 active:border-b-2 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "border-[var(--lingo-green-shadow)] bg-[var(--lingo-green)] text-white hover:brightness-105",
        secondary: "border-[var(--lingo-blue-shadow)] bg-[var(--lingo-blue)] text-white hover:brightness-105",
        warning: "border-[color-mix(in_oklch,var(--lingo-orange),black_16%)] bg-[var(--lingo-yellow)] text-[var(--lingo-ink)] hover:brightness-105",
        danger: "border-[color-mix(in_oklch,var(--lingo-red),black_18%)] bg-[var(--lingo-red)] text-white hover:brightness-105",
        outline: "border-[var(--lingo-border)] bg-white text-[var(--lingo-ink)] hover:bg-[var(--lingo-soft)]",
        ghost: "border-transparent bg-transparent text-[var(--lingo-ink)] hover:bg-[var(--lingo-soft)] active:border-transparent"
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-base",
        lg: "h-13 px-7 text-lg",
        xl: "h-16 px-9 text-xl rounded-3xl",
        icon: "size-11 p-0"
      },
      fullWidth: {
        true: "w-full",
        false: ""
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      fullWidth: false
    }
  }
)

export interface LingoButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof lingoButtonVariants> {
  asChild?: boolean
}

function LingoButton({ className, variant, size, fullWidth, asChild = false, ...props }: LingoButtonProps) {
  const Comp = asChild ? Slot : "button"

  return <Comp className={cn(lingoButtonVariants({ variant, size, fullWidth, className }))} {...props} />
}

export { LingoButton, lingoButtonVariants }
