
import React, {
    useEffect,
    useState
} from "react"

import {
    View,
    StyleSheet
} from "react-native"

import type {
    CompositeScreenProps
} from "@react-navigation/native"

import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    BottomTabScreenProps
} from "@react-navigation/bottom-tabs"

import type {
    DiscoverStackParamList,
    MainTabParamList,
    RootStackParamList
} from "@/types/Navigation"

import type {
    Category
} from "@/types/Recipe"

import type {
    RecipeFilters as RecipeFiltersState,
    DifficultyFilter,
    DurationFilter
} from "@/types/RecipeFilters"

import {
    defaultRecipeFilters,
    hasActiveFilters
} from "@/utils/filterRecipes"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import CategoryGrid from "@/components/atomic-design/organisms/CategoryGrid"

import RandomRecipe from "@/components/atomic-design/organisms/RandomRecipe"

import RecipeSearchResults from "@/components/atomic-design/organisms/RecipeSearchResults"

import RecipeFilters from "@/components/atomic-design/organisms/RecipeFilters"

import SearchBar from "@/components/atomic-design/molecules/SearchBar"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

import {
    useAuthStore
} from "@/store/useAuthStore"

import {
    useRecipeSearchStore
} from "@/store/useRecipeSearchStore"

import {
    useDebounce
} from "@/hooks/useDebounce"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

type DiscoverScreenProps = CompositeScreenProps<

    NativeStackScreenProps<
        DiscoverStackParamList,
        "Discover"
    >,

    CompositeScreenProps<

        BottomTabScreenProps<
            MainTabParamList,
            "DiscoverTab"
        >,

        NativeStackScreenProps<
            RootStackParamList,
            "Main"
        >
    >
>

function DiscoverScreen(
    props: DiscoverScreenProps
) {

    const { navigation } = props

    const { colors } = useTheme()

    const session = useAuthStore(
        state => state.session
    )

    // Recherche

    const [searchQuery, setSearchQuery] =
        useState("")

    const normalizedQuery =
        searchQuery.trim()

    const debouncedQuery =
        useDebounce(normalizedQuery, 400)

    // Filtres

    const [filters, setFilters] =
        useState<RecipeFiltersState>(
            defaultRecipeFilters
        )

    const isFiltered =
        hasActiveFilters(filters)

    const shouldShowResults =
        normalizedQuery.length > 0 ||
        isFiltered

    // Store Zustand

    const searchRecipes = useRecipeSearchStore(
        state => state.searchRecipes
    )

    const clearSearch = useRecipeSearchStore(
        state => state.clearSearch
    )

    // Recherche avec debounce

    useEffect(() => {

        if (!shouldShowResults) {

            clearSearch()

            return
        }

        if (
            debouncedQuery !== normalizedQuery
        ) {
            return
        }

        void searchRecipes(debouncedQuery)

    }, [
        debouncedQuery,
        normalizedQuery,
        shouldShowResults,
        searchRecipes,
        clearSearch
    ])

    // Nettoyage des résultats

    useEffect(() => {

        return () => {

            clearSearch()
        }

    }, [clearSearch])

    // Modification de la recherche

    function handleSearchChange(
        value: string
    ) {

        if (
            value.trim() !== normalizedQuery
        ) {

            clearSearch()
        }

        setSearchQuery(value)
    }

    // Modification de la difficulté

    function handleDifficultyChange(
        difficulty: DifficultyFilter
    ) {

        setFilters(previous => ({

            ...previous,

            difficulty
        }))
    }

    // Modification de la durée

    function handleDurationChange(
        maxDuration: DurationFilter
    ) {

        setFilters(previous => ({

            ...previous,

            maxDuration
        }))
    }

    // Réinitialisation des filtres

    function handleResetFilters() {

        setFilters(defaultRecipeFilters)
    }

    // Navigation vers une catégorie

    function handleCategoryPress(
        category: Category
    ) {

        navigation.navigate("Category", {

            category
        })
    }

    // Navigation vers une recette

    function handleRecipePress(
        recipeId: string
    ) {

        navigation.navigate("RecipeDetail", {

            recipeId
        })
    }

    // Header de la grille

    const header = (

        <View style={styles.header}>

            <Button

                title="Scanner un QR Code"

                variant="secondary"

                onPress={() =>
                    navigation.navigate("QRScanner")
                }
            />

            <RandomRecipe

                onRecipePress={
                    handleRecipePress
                }
            />

            <View style={styles.sectionHeader}>

                <Text
                    style={[
                        styles.sectionTitle,
                        {
                            color: colors.text
                        }
                    ]}
                >

                    Explorer les catégories

                </Text>

                <Text
                    style={[
                        styles.subtitle,
                        {
                            color: colors.textSecondary
                        }
                    ]}
                >

                    Choisissez selon vos envies

                </Text>

            </View>

        </View>
    )

    return (
        <AppLayout

            title="CookNote"

            subtitle={
                `Bonjour ${session?.name ?? ""} 👋`
            }

            scrollable={false}

            padded={false}

            onProfilePress={() =>
                navigation.navigate("Profile")
            }
        >

            <View style={styles.container}>

                <View style={styles.searchSection}>

                    <Text
                        style={[
                            styles.title,
                            {
                                color: colors.text
                            }
                        ]}
                    >

                        Que cuisine-t-on aujourd'hui ?

                    </Text>

                    <SearchBar

                        value={searchQuery}

                        onChangeText={
                            handleSearchChange
                        }

                        placeholder="Rechercher une recette..."
                    />

                    <RecipeFilters

                        filters={filters}

                        onDifficultyChange={
                            handleDifficultyChange
                        }

                        onDurationChange={
                            handleDurationChange
                        }

                        onReset={
                            handleResetFilters
                        }
                    />

                </View>

                {shouldShowResults ? (

                    <RecipeSearchResults

                        query={normalizedQuery}

                        filters={filters}

                        onRecipePress={
                            handleRecipePress
                        }
                    />

                ) : (

                    <CategoryGrid

                        header={header}

                        onCategoryPress={
                            handleCategoryPress
                        }
                    />

                )}

            </View>

        </AppLayout>
    )
}

const styles = StyleSheet.create({

    container: {

        flex: 1
    },

    searchSection: {

        paddingHorizontal: spacing.lg,

        paddingVertical: spacing.md,

        gap: spacing.md
    },

    header: {

        gap: spacing.xl
    },

    title: {

        fontSize: 24,

        lineHeight: 32,

        fontWeight: "700"
    },

    sectionHeader: {

        gap: spacing.xs
    },

    sectionTitle: {

        fontSize: 20,

        fontWeight: "700"
    },

    subtitle: {

        fontSize: 14,

        lineHeight: 21
    }
})

export default DiscoverScreen
