import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Focus styles come from the global :focus-visible rule. Touch screens get a 44 px hit area.
const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50 pointer-coarse:min-h-11",
    {
        variants: {
            variant: {
                default: "bg-action text-action-foreground hover:bg-action/90 active:bg-action/80",
                outline:
                    "border border-input bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground active:bg-accent/60",
                ghost: "text-foreground hover:bg-accent hover:text-accent-foreground active:bg-accent/60",
            },
            size: {
                default: "h-10 px-4 py-2",
                lg: "h-11 px-6",
                icon: "h-10 w-10 pointer-coarse:min-w-11",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button"
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }
