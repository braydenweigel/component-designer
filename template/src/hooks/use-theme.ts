import { createContext, useContext } from "react"

type ResolvedTheme = "light" | "dark"
type Theme = ResolvedTheme | "system"

type ThemeContextValue = {
    /** The selected theme, which may be "system" */
    theme: Theme
    /** The theme actually showing, with "system" resolved to light or dark */
    resolvedTheme: ResolvedTheme
    setTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function useTheme() {
    const context = useContext(ThemeContext)
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider")
    }
    return context
}

export { ThemeContext, useTheme, type ResolvedTheme, type Theme }
