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
const baseClasses = ""

// Tailwind classes specific to each variant
const variantClasses: Record<ButtonVariant, string> = {
    default: "",
    secondary: "",
    outline: "",
    ghost: "",
    link: "",
    delete: "",
}

// Tailwind classes specific to each size
const sizeClasses: Record<ButtonSize, string> = {
    default: "",
    xs: "",
    sm: "",
    lg: "",
    icon: "",
    "icon-xs": "",
    "icon-sm": "",
    "icon-lg": "",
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
