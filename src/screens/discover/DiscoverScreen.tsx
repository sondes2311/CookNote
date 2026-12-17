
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

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import CategoryGrid from "@/components/atomic-design/organisms/CategoryGrid"

import RandomRecipe from "@/components/atomic-design/organisms/RandomRecipe"

import RecipeSearchResults from "@/components/atomic-design/organisms/RecipeSearchResults"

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

    const [searchQuery, setSearchQuery] =
        useState("")

    const debouncedQuery =
        useDebounce(searchQuery, 400)

    const searchRecipes = useRecipeSearchStore(
        state => state.searchRecipes
    )

    const clearSearch = useRecipeSearchStore(
        state => state.clearSearch
    )

    const isSearching =
        searchQuery.trim().length > 0

    useEffect(() => {

        if (
            debouncedQuery.trim() !==
            searchQuery.trim()
        ) {
            return
        }

        if (debouncedQuery.trim()) {

            void searchRecipes(debouncedQuery)

        } else {

            clearSearch()
        }

    }, [
        debouncedQuery,
        searchQuery,
        searchRecipes,
        clearSearch
    ])

    useEffect(() => {

        return () => {

            clearSearch()
        }

    }, [clearSearch])

    function handleSearchChange(value: string) {

        if (
            value.trim() !== searchQuery.trim()
        ) {

            clearSearch()
        }

        setSearchQuery(value)
    }

    function handleCategoryPress(
        category: Category
    ) {

        navigation.navigate("Category", {

            category
        })
    }

    function handleRecipePress(
        recipeId: string
    ) {

        navigation.navigate("RecipeDetail", {

            recipeId
        })
    }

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

            subtitle={`Bonjour ${session?.name ?? ""} 👋`}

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

                </View>

                {isSearching ? (

                    <RecipeSearchResults

                        query={searchQuery}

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

        paddingVertical: spacing.lg,

        gap: spacing.lg
    },

    header: {

        gap: spacing.xl
    },

    title: {

        fontSize: 26,

        lineHeight: 34,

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
