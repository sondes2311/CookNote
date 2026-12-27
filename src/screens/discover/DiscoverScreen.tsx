
import React, {
    useEffect,
    useState
} from "react"
import Svg, { Path, Rect } from "react-native-svg"
import {
    View,
    StyleSheet,
    Pressable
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

const { colors, isDark } = useTheme()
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

        searchRecipes(debouncedQuery)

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

            {/* Recette aléatoire */}

            <RandomRecipe

                onRecipePress={
                    handleRecipePress
                }
            />

            {/* En-tête de la grille */}

            <View style={styles.sectionHeader}>

                <Text
                    style={[
                        styles.sectionTitle,
                        { color: colors.text }
                    ]}
                >
                    Catégories
                </Text>

                <Text
                    style={[
                        styles.sectionSubtitle,
                        { color: colors.textSecondary }
                    ]}
                >
                    Explorez par type de cuisine
                </Text>

            </View>

        </View>
    )

    return (
        <AppLayout

            title="CookNote"

            subtitle={
                session?.name
                    ? `Bonjour, ${session.name}`
                    : undefined
            }

            scrollable={false}

            padded={false}

            onProfilePress={() =>
                navigation.navigate("Profile")
            }
        >

            <View style={styles.container}>

                {/* Zone de recherche */}

                <View
                    style={[
                        styles.searchSection,
                        { borderBottomColor: colors.border }
                    ]}
                >
                    <Text
                        style={[
                            styles.title,
                            { color: colors.text }
                        ]}
                    >
                        Que cuisinez-vous aujourd'hui ?
                    </Text>
<View style={styles.searchRow}>

    <View style={styles.searchBarWrapper}>

        <SearchBar
            value={searchQuery}
            onChangeText={handleSearchChange}
            placeholder="Rechercher une recette..."
        />

    </View>

  <Pressable
    onPress={() =>
        navigation.navigate("QRScanner")
    }
    accessibilityRole="button"
    accessibilityLabel="Scanner un QR Code"
    style={({ pressed }) => [
        styles.qrButton,
        { backgroundColor: colors.primary },
        pressed && styles.qrPressed
    ]}
>
    <Svg
        width={25}
        height={25}
        viewBox="0 0 24 24"
        fill="none"
        stroke={isDark ? colors.background : colors.white}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <Path d="M3 8V5a2 2 0 0 1 2-2h3" />
        <Path d="M16 3h3a2 2 0 0 1 2 2v3" />
        <Path d="M21 16v3a2 2 0 0 1-2 2h-3" />
        <Path d="M8 21H5a2 2 0 0 1-2-2v-3" />

        <Rect x={7} y={7} width={3} height={3} />
        <Rect x={14} y={7} width={3} height={3} />
        <Rect x={7} y={14} width={3} height={3} />

        <Path d="M14 14h3v3h-3z" />
    </Svg>
</Pressable>

</View>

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

    // --- Section recherche ---

    searchSection: {

        paddingHorizontal: spacing.lg,

        paddingTop: spacing.lg,

        paddingBottom: spacing.md,

        gap: spacing.md,

        borderBottomWidth: StyleSheet.hairlineWidth
    },

    title: {

        fontSize: 22,

        lineHeight: 30,

        fontWeight: "800",

        letterSpacing: -0.4
    },

    searchRow: {

        flexDirection: "row",

        alignItems: "center",

        gap: spacing.sm
    },

    searchBarWrapper: {

        flex: 1,
          minWidth: 0
    },

    // Bouton QR Code inline

   qrButton: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center"
},

qrPressed: {
    opacity: 0.75
},

    header: {

        gap: spacing.lg
    },

    // Titre de section

    sectionHeader: {

        gap: 2
    },

    sectionTitle: {

        fontSize: 17,

        fontWeight: "700",

        letterSpacing: -0.1
    },

    sectionSubtitle: {

        fontSize: 13,

        lineHeight: 18
    }
})

export default DiscoverScreen
