import {
    useLayoutEffect,
    useMemo,
    useState,
    useSyncExternalStore,
    type ReactNode,
} from "react"
import { ThemeContext, type ResolvedTheme, type Theme } from "../hooks/use-theme"

type ThemeProviderProps = {
    children: ReactNode
    /** Used until the user picks a theme */
    defaultTheme?: Theme
    /** localStorage key the user's choice is saved under */
    storageKey?: string
}

const darkQuery = window.matchMedia("(prefers-color-scheme: dark)")

function subscribeToSystemTheme(onChange: () => void) {
    darkQuery.addEventListener("change", onChange)
    return () => darkQuery.removeEventListener("change", onChange)
}

function getSystemTheme(): ResolvedTheme {
    return darkQuery.matches ? "dark" : "light"
}

// localStorage can throw when the browser blocks site data
function readStoredTheme(key: string): Theme | null {
    try {
        const value = localStorage.getItem(key)
        return value === "light" || value === "dark" || value === "system"
            ? value
            : null
    } catch {
        return null
    }
}

function storeTheme(key: string, theme: Theme) {
    try {
        localStorage.setItem(key, theme)
    } catch {
        // The theme still applies, it just won't be remembered
    }
}

function ThemeProvider({
    children,
    defaultTheme = "system",
    storageKey = "theme",
}: ThemeProviderProps) {
    const [theme, setTheme] = useState<Theme>(
        () => readStoredTheme(storageKey) ?? defaultTheme,
    )
    const systemTheme = useSyncExternalStore(
        subscribeToSystemTheme,
        getSystemTheme,
    )
    const resolvedTheme = theme === "system" ? systemTheme : theme

    // Layout effect so the class is set before the browser paints
    useLayoutEffect(() => {
        const { classList } = document.documentElement
        classList.remove("light", "dark")
        classList.add(resolvedTheme)
    }, [resolvedTheme])

    const value = useMemo(
        () => ({
            theme,
            resolvedTheme,
            setTheme: (next: Theme) => {
                storeTheme(storageKey, next)
                setTheme(next)
            },
        }),
        [theme, resolvedTheme, storageKey],
    )

    return <ThemeContext value={value}>{children}</ThemeContext>
}

export { ThemeProvider, type ThemeProviderProps }
