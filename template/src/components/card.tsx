import type { ComponentProps } from "react"
import { twMerge } from "tailwind-merge"

type CardSize = "default" | "sm"

type CardProps = ComponentProps<"div"> & {
    size?: CardSize
}

// Tailwind classes shared by every size
const baseClasses = "flex flex-col bg-card text-card-foreground border border-border"

// Tailwind classes specific to each size
const sizeClasses: Record<CardSize, string> = {
    default: "w-md p-6",
    sm: "w-sm p-4",
}

function Card({ className, size = "default", ...props }: CardProps) {
    return (
        <div
            // When classes conflict, the later one wins
            className={twMerge(baseClasses, sizeClasses[size], className)}
            {...props}
        />
    )
}

export { Card, type CardProps, type CardSize }
