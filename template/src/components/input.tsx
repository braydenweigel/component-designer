import { Input as InputPrimitive } from "@base-ui/react/input"
import { twMerge } from "tailwind-merge"

type InputVariant = "default" | "secondary"

type InputProps = InputPrimitive.Props & {
    variant?: InputVariant
}

// Tailwind classes shared by every variant
const baseClasses = "h-8 p-1 outline-none placeholder:text-muted-foreground focus:placeholder:opacity-0"

// Tailwind classes specific to each variant
const variantClasses: Record<InputVariant, string> = {
    default: "bg-background border border-border text-foreground focus:bg-muted focus:ring-1 focus:ring-border",
    secondary: "bg-secondary text-secondary-foreground focus:bg-foreground/10",
}

function Input({ className, variant = "default", ...props }: InputProps) {
    return (
        <InputPrimitive
            // Base UI also accepts className as a function of the input's state
            className={(state) =>
                // When classes conflict, the later one wins
                twMerge(
                    baseClasses,
                    variantClasses[variant],
                    typeof className === "function" ? className(state) : className,
                )
            }
            {...props}
        />
    )
}

export { Input, type InputProps, type InputVariant }
