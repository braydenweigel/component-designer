import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { twMerge } from "tailwind-merge"

type ButtonVariant =
    | "default"
    | "secondary"
    | "outline"
    | "ghost"
    | "link"
    | "delete"

type ButtonSize =
    | "default"
    | "xs"
    | "sm"
    | "lg"
    | "icon"
    | "icon-xs"
    | "icon-sm"
    | "icon-lg"

type ButtonProps = ButtonPrimitive.Props & {
    variant?: ButtonVariant
    size?: ButtonSize
}

// Tailwind classes shared by every variant
const baseClasses = "inline-flex shrink-0 items-center justify-center whitespace-nowrap text-sm"

// Tailwind classes specific to each variant
const variantClasses: Record<ButtonVariant, string> = {
    default: "bg-primary text-primary-foreground hover:bg-primary/80",
    secondary: "bg-secondary text-secondary-foreground hover:bg-foreground/10",
    outline: "bg-background border border-border text-foreground hover:bg-muted",
    ghost: "hover:bg-muted/80",
    link: "text-primary hover:underline",
    delete: "bg-delete text-delete-foreground hover:bg-delete/80",
}

// Tailwind classes specific to each size
const sizeClasses: Record<ButtonSize, string> = {
    default: "h-8 min-w-8 px-2",
    xs: "h-6 min-w-6 px-1",
    sm: "h-7 min-w-7 px-2",
    lg: "h-10 min-w-10 px-2.5",
    icon: "size-8",
    "icon-xs": "size-6",
    "icon-sm": "size-7",
    "icon-lg": "size-10",
}

function Button({
    className,
    variant = "default",
    size = "default",
    ...props
}: ButtonProps) {
    return (
        <ButtonPrimitive
            // Base UI also accepts className as a function of the button's state
            className={(state) =>
                // When classes conflict, the later one wins
                twMerge(
                    baseClasses,
                    variantClasses[variant],
                    sizeClasses[size],
                    typeof className === "function" ? className(state) : className,
                )
            }
            {...props}
        />
    )
}

export { Button, type ButtonProps, type ButtonSize, type ButtonVariant }
