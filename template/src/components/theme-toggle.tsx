import { useTheme } from "../hooks/use-theme"
import { Button } from "./button"

function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme()
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark"

    return (
        <Button variant="outline" onClick={() => setTheme(nextTheme)}>
            Switch to {nextTheme} mode
        </Button>
    )
}

export { ThemeToggle }
