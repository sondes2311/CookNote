
import React from "react"

import {
    View,
    FlatList,
    Pressable,
    ActivityIndicator,
    StyleSheet
} from "react-native"

import type {
    ListRenderItem
} from "react-native"

import type {
    Recipe
} from "@/types/Recipe"

import type {
    RecipeSearchResultsProps
} from "@/types/RecipeSearchResults"

import {
    useRecipeSearchStore
} from "@/store/useRecipeSearchStore"

import {
    filterRecipes
} from "@/utils/filterRecipes"

import {
    categories
} from "@/constants/categories"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

import FavoriteButton from "@/components/atomic-design/molecules/FavoriteButton"

function RecipeSearchResults(
    props: RecipeSearchResultsProps
) {

    const {
        query,
        filters,
        onRecipePress
    } = props

    const { colors } = useTheme()

    const results = useRecipeSearchStore(
        state => state.results
    )

    const status = useRecipeSearchStore(
        state => state.status
    )

    const activeQuery = useRecipeSearchStore(
        state => state.query
    )

    const error = useRecipeSearchStore(
        state => state.error
    )

    const retry = useRecipeSearchStore(
        state => state.retry
    )

    const filteredResults =
        filterRecipes(results, filters)

    // Affichage d'une recette

    const renderItem: ListRenderItem<Recipe> =
        ({ item }) => {

            const category = categories.find(
                category =>
                    category.id === item.category
            )

            return (
                <View
                    style={[
                        styles.card,
                        {
                            backgroundColor:
                                colors.surface,

                            borderColor:
                                colors.border
                        }
                    ]}
                >

                    <Pressable

                        onPress={() =>
                            onRecipePress(item.id)
                        }

                        accessibilityRole="button"

                        accessibilityLabel={
                            item.title
                        }

                        style={({ pressed }) => [

                            styles.recipeContent,

                            {
                                opacity:
                                    pressed ? 0.7 : 1
                            }
                        ]}
                    >

                        <View
                            style={[
                                styles.image,
                                {
                                    backgroundColor:
                                        colors.background
                                }
                            ]}
                        >

                            <Text style={styles.emoji}>

                                {category?.emoji ??
                                    "🍽️"}

                            </Text>

                        </View>

                        <View style={styles.details}>

                            <Text
                                style={[
                                    styles.recipeTitle,
                                    {
                                        color: colors.text
                                    }
                                ]}
                            >

                                {item.title}

                            </Text>

                            <Text
                                style={{
                                    color:
                                        colors.textSecondary
                                }}
                            >

                                {category?.title ??
                                    item.category}

                            </Text>

                            <View style={styles.metadata}>

                                <Text
                                    style={{
                                        color:
                                            colors.textSecondary
                                    }}
                                >

                                    ⏱ {item.durationMin} min

                                </Text>

                                <Text
                                    style={[
                                        styles.difficulty,
                                        {
                                            color:
                                                colors.primary
                                        }
                                    ]}
                                >

                                    {item.difficulty}

                                </Text>

                            </View>

                        </View>

                    </Pressable>

                    <FavoriteButton
                        recipeId={item.id}
                    />

                </View>
            )
        }

    // État de chargement

    if (
        status === "loading" ||
        status === "idle" ||
        activeQuery !== query.trim()
    ) {

        return (
            <View style={styles.stateContainer}>

                <ActivityIndicator
                    size="large"
                    color={colors.primary}
                />

                <Text>

                    Recherche en cours...

                </Text>

            </View>
        )
    }

    // État d'erreur

    if (status === "error") {

        return (
            <View style={styles.stateContainer}>

                <Text style={styles.stateIcon}>

                    ⚠️

                </Text>

                <Text
                    style={{
                        color: colors.error,
                        textAlign: "center"
                    }}
                >

                    {error ??
                        "Une erreur est survenue."}

                </Text>

                <Button

                    title="Réessayer"

                    onPress={() => {
                        void retry()
                    }}
                />

            </View>
        )
    }

    // Liste des résultats

    return (
        <FlatList

            style={styles.list}

            data={filteredResults}

            keyExtractor={item => item.id}

            renderItem={renderItem}

            keyboardShouldPersistTaps="handled"

            contentContainerStyle={
                styles.listContent
            }

            showsVerticalScrollIndicator={false}

            ListHeaderComponent={

                <View style={styles.header}>

                    <Text
                        style={[
                            styles.sectionTitle,
                            {
                                color: colors.text
                            }
                        ]}
                    >

                        Résultats de recherche

                    </Text>

                    <Text
                        style={{
                            color: colors.textSecondary
                        }}
                    >

                        {filteredResults.length} recette(s)

                        {query.trim()
                            ? ` pour « ${query.trim()} »`
                            : " correspondant aux filtres"}

                    </Text>

                </View>
            }

            ListEmptyComponent={

                <View style={styles.stateContainer}>

                    <Text style={styles.stateIcon}>

                        🔍

                    </Text>

                    <Text
                        style={[
                            styles.sectionTitle,
                            {
                                color: colors.text
                            }
                        ]}
                    >

                        Aucune recette trouvée

                    </Text>

                    <Text
                        style={{
                            color: colors.textSecondary,
                            textAlign: "center"
                        }}
                    >

                        Essayez une autre recherche
                        ou modifiez les filtres.

                    </Text>

                </View>
            }
        />
    )
}

const styles = StyleSheet.create({

    list: {

        flex: 1
    },

    listContent: {

        paddingHorizontal: spacing.lg,

        paddingBottom: spacing.xl,

        gap: spacing.md
    },

    header: {

        gap: spacing.sm,

        marginBottom: spacing.sm
    },

    sectionTitle: {

        fontSize: 19,

        fontWeight: "700"
    },

    card: {

        flexDirection: "row",

        alignItems: "center",

        borderWidth: 1,

        borderRadius: 16,

        padding: spacing.md,

        gap: spacing.md
    },

    recipeContent: {

        flex: 1,

        flexDirection: "row",

        alignItems: "center",

        gap: spacing.md
    },

    image: {

        width: 75,

        height: 80,

        borderRadius: 12,

        alignItems: "center",

        justifyContent: "center"
    },

    emoji: {

        fontSize: 36,

        lineHeight: 48
    },

    details: {

        flex: 1,

        gap: spacing.xs
    },

    recipeTitle: {

        fontSize: 16,

        fontWeight: "700"
    },

    metadata: {

        flexDirection: "row",

        flexWrap: "wrap",

        gap: spacing.sm
    },

    difficulty: {

        fontWeight: "600"
    },

    stateContainer: {

        alignItems: "center",

        justifyContent: "center",

        padding: spacing.xl,

        gap: spacing.lg,

        minHeight: 230
    },

    stateIcon: {

        fontSize: 45,

        lineHeight: 56
    }
})

export default RecipeSearchResults
