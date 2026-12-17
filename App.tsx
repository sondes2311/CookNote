
import React, { useState } from "react"
import RootNavigator from "@/navigation/RootNavigator"
import {
    View,
    StyleSheet,
    Alert,
    ActivityIndicator,
    Text as NativeText,
    Button as NativeButton
} from "react-native"

import {
    SafeAreaProvider
} from "react-native-safe-area-context"

import {
    ThemeProvider,
    useTheme
} from "@/theme/ThemeContext"

import {
    useHydration
} from "@/hooks/useHydration"

import { spacing } from "@/theme/spacing"

import Button from "@/components/atomic-design/atoms/Button"

import SearchBar from "@/components/atomic-design/molecules/SearchBar"

import RecipeList from "@/components/atomic-design/organisms/RecipeList"

import type {
    RecipeListItem
} from "@/components/atomic-design/organisms/RecipeList"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

// Recettes de test

const testRecipes: RecipeListItem[] = [
    {
        id: "1",
        title: "Pâtes à la tomate",
        category: "Plats principaux",
        duration: 25,
        difficulty: "easy"
    },
    {
        id: "2",
        title: "Salade composée",
        category: "Entrées",
        duration: 15,
        difficulty: "easy"
    },
    {
        id: "3",
        title: "Poulet au four",
        category: "Plats principaux",
        duration: 45,
        difficulty: "medium"
    },
    {
        id: "4",
        title: "Gâteau au chocolat",
        category: "Desserts",
        duration: 60,
        difficulty: "hard"
    }
]

// Types

type TestState =
    | "success"
    | "loading"
    | "error"
    | "empty"

// Écran temporaire du Design System

function DesignSystemScreen() {

    const { isDark, toggleTheme } = useTheme()

    const [search, setSearch] = useState("")

    const [favoriteIds, setFavoriteIds] =
        useState<string[]>([])

    const [testState, setTestState] =
        useState<TestState>("success")

    const filteredRecipes = testRecipes.filter(
        recipe =>
            recipe.title
                .toLowerCase()
                .includes(search.trim().toLowerCase())
    )

    function toggleFavorite(id: string) {

        setFavoriteIds(previous =>
            previous.includes(id)
                ? previous.filter(item => item !== id)
                : [...previous, id]
        )
    }

    return (
        <AppLayout
            title="🍳 CookNote"
            subtitle="Que cuisine-t-on aujourd'hui ?"
            padded={false}
            scrollable={false}
            onProfilePress={() =>
                Alert.alert("Profil", "Page profil")
            }
        >

            <View style={styles.controls}>

                <SearchBar
                    value={search}
                    onChangeText={setSearch}
                />

                <Button
                    title={
                        isDark
                            ? "☀️ Thème clair"
                            : "🌙 Thème sombre"
                    }
                    variant="secondary"
                    onPress={toggleTheme}
                />

                <View style={styles.testRow}>

                    <View style={styles.testButton}>
                        <Button
                            title="Succès"
                            onPress={() =>
                                setTestState("success")
                            }
                        />
                    </View>

                    <View style={styles.testButton}>
                        <Button
                            title="Chargement"
                            onPress={() =>
                                setTestState("loading")
                            }
                        />
                    </View>

                </View>

                <View style={styles.testRow}>

                    <View style={styles.testButton}>
                        <Button
                            title="Erreur"
                            variant="danger"
                            onPress={() =>
                                setTestState("error")
                            }
                        />
                    </View>

                    <View style={styles.testButton}>
                        <Button
                            title="Liste vide"
                            variant="secondary"
                            onPress={() =>
                                setTestState("empty")
                            }
                        />
                    </View>

                </View>

            </View>

            <RecipeList
                recipes={
                    testState === "empty"
                        ? []
                        : filteredRecipes
                }

                favoriteIds={favoriteIds}

                loading={testState === "loading"}

                error={
                    testState === "error"
                        ? "Impossible de récupérer les recettes."
                        : null
                }

                onFavoritePress={toggleFavorite}

                onRecipePress={id =>
                    Alert.alert(
                        "Recette",
                        `Recette ${id}`
                    )
                }

                onRetry={() =>
                    setTestState("success")
                }
            />

        </AppLayout>
    )
}

// Composant principal

function App() {

    const {
        isHydrated,
        error,
        retry
    } = useHydration()

    // Erreur pendant la réhydratation

    if (error) {

        return (
            <SafeAreaProvider>

                <View style={styles.startupContainer}>

                    <NativeText style={styles.startupTitle}>
                        CookNote
                    </NativeText>

                    <NativeText style={styles.errorText}>
                        {error}
                    </NativeText>

                    <NativeButton
                        title="Réessayer"
                        onPress={retry}
                        color="#2D6A4F"
                    />

                </View>

            </SafeAreaProvider>
        )
    }

    // Attendre le chargement des stores

    if (!isHydrated) {

        return (
            <SafeAreaProvider>

                <View style={styles.startupContainer}>

                    <NativeText style={styles.startupTitle}>
                        🍳 CookNote
                    </NativeText>

                    <ActivityIndicator
                        size="large"
                        color="#2D6A4F"
                    />

                    <NativeText style={styles.loadingText}>
                        Chargement de vos données...
                    </NativeText>

                </View>

            </SafeAreaProvider>
        )
    }

    // Application prête

    return (
        <SafeAreaProvider>

            <ThemeProvider>

<RootNavigator />
            </ThemeProvider>

        </SafeAreaProvider>
    )
}

// Styles

const styles = StyleSheet.create({

    controls: {
        padding: spacing.lg,
        gap: spacing.md
    },

    testRow: {
        flexDirection: "row",
        gap: spacing.sm
    },

    testButton: {
        flex: 1
    },

    startupContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FFF8EE",
        padding: spacing.xl,
        gap: spacing.lg
    },

    startupTitle: {
        fontSize: 32,
        fontWeight: "700",
        color: "#2D6A4F"
    },

    loadingText: {
        fontSize: 16,
        color: "#2D6A4F",
        textAlign: "center"
    },

    errorText: {
        fontSize: 16,
        color: "#DC2626",
        textAlign: "center"
    }
})

export default App
