import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-orange/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40 select-none",
  {
    variants: {
      variant: {
        default: [
          "relative overflow-hidden",
          "bg-white text-zinc-900",
          "shadow-[0_1px_2px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.9)]",
          "hover:bg-zinc-50 hover:shadow-[0_2px_8px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.9)]",
          "active:scale-[0.98] active:shadow-[0_1px_2px_rgba(0,0,0,0.3)]",
        ].join(" "),
        primary: [
          "relative overflow-hidden",
          "bg-gradient-to-b from-primary-orange to-orange-600 text-white",
          "shadow-[0_1px_2px_rgba(0,0,0,0.4),0_0_0_1px_rgba(249,115,22,0.5),inset_0_1px_0_rgba(255,255,255,0.15)]",
          "hover:from-orange-500 hover:to-orange-600 hover:shadow-[0_2px_12px_rgba(249,115,22,0.35),0_0_0_1px_rgba(249,115,22,0.6)]",
          "active:scale-[0.98]",
        ].join(" "),
        outline: [
          "bg-transparent text-text-primary",
          "border border-border",
          "shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
          "hover:bg-surface-raised hover:border-border-strong hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]",
          "active:scale-[0.98] active:bg-surface",
        ].join(" "),
        ghost: [
          "bg-transparent text-text-secondary",
          "hover:text-text-primary hover:bg-surface-raised",
          "active:text-foreground active:bg-surface",
        ].join(" "),
        link: [
          "bg-transparent text-text-secondary underline-offset-4",
          "hover:underline hover:text-text-primary",
        ].join(" "),
        glow: [
          "relative overflow-hidden",
          "bg-gradient-to-b from-primary-orange/90 to-orange-600/90 text-white",
          "shadow-[0_0_20px_rgba(249,115,22,0.3),0_1px_2px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.15)]",
          "hover:shadow-[0_0_32px_rgba(249,115,22,0.45),0_4px_16px_rgba(249,115,22,0.2),inset_0_1px_0_rgba(255,255,255,0.2)]",
          "hover:from-orange-400 hover:to-orange-600",
          "active:scale-[0.97]",
        ].join(" "),
      },
      size: {
        default: "h-10 px-5 py-2.5",
        sm: "h-8 rounded-lg px-3.5 text-xs",
        lg: "h-12 rounded-xl px-7 text-base",
        xl: "h-14 rounded-xl px-9 text-base font-semibold",
        icon: "h-10 w-10 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(
          "premium-button",
          buttonVariants({ variant, size, className })
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
