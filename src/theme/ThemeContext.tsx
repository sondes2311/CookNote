
import React, {
    createContext,
    useContext,
    useState,
    useCallback,
    useMemo
} from "react"

import type { ReactNode } from "react"

import { lightColors, darkColors } from "./colors"

import type { ThemeColors } from "./colors"

import { storage } from "@/store/storage"

import { useAuthStore } from "@/store/useAuthStore"

// Types

type ThemeMode = "light" | "dark"

type ThemeContextValue = {
    mode: ThemeMode
    colors: ThemeColors
    isDark: boolean
    toggleTheme: () => void
    setTheme: (mode: ThemeMode) => void
}

type ThemeProviderProps = {
    children: ReactNode
}

// Création du contexte

const ThemeContext = createContext<
    ThemeContextValue | undefined
>(undefined)

// Clé de stockage propre à chaque utilisateur

function getThemeStorageKey(
    userId: string | undefined
): string {

    return userId
        ? `cooknote-theme-${userId}`
        : "cooknote-theme-guest"
}

// Charger le thème de l'utilisateur

function loadUserTheme(
    userId: string | undefined
): ThemeMode {

    const key = getThemeStorageKey(userId)

    const savedTheme = storage.getString(key)

    return savedTheme === "dark"
        ? "dark"
        : "light"
}

// Provider

function ThemeProvider(props: ThemeProviderProps) {

    const { children } = props

    // Récupérer l'utilisateur connecté

    const userId = useAuthStore(
        state => state.session?.id
    )

    // Préférences de thème par utilisateur

    const [themePreferences, setThemePreferences] =
        useState<Record<string, ThemeMode>>({})

    const storageKey = getThemeStorageKey(userId)

    const mode =
        themePreferences[storageKey] ??
        loadUserTheme(userId)

    // Modifier et sauvegarder le thème

    const setTheme = useCallback(
        (newMode: ThemeMode) => {

            storage.set(storageKey, newMode)

            setThemePreferences(previous => ({

                ...previous,

                [storageKey]: newMode

            }))

        },
        [storageKey]
    )

    // Basculer entre les deux thèmes

    const toggleTheme = useCallback(() => {

        setTheme(
            mode === "light"
                ? "dark"
                : "light"
        )

    }, [mode, setTheme])

    // Valeur du contexte

    const value = useMemo<ThemeContextValue>(
        () => ({

            mode,

            colors: mode === "dark"
                ? darkColors
                : lightColors,

            isDark: mode === "dark",

            toggleTheme,

            setTheme

        }),
        [mode, toggleTheme, setTheme]
    )

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    )
}

// Hook personnalisé

function useTheme(): ThemeContextValue {

    const context = useContext(ThemeContext)

    if (context === undefined) {

        throw new Error(
            "useTheme must be used inside ThemeProvider"
        )
    }

    return context
}

// Exports

export type {
    ThemeMode
}

export {
    ThemeProvider,
    useTheme
}
