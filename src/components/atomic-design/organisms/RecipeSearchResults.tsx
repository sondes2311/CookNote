
import React from "react"
import {
    filterRecipes
} from "@/utils/filterRecipes"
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
    const renderItem: ListRenderItem<Recipe> =
        ({ item }) => {

            const category = categories.find(
                category => category.id === item.category
            )

            return (
                <Pressable

                    onPress={() =>
                        onRecipePress(item.id)
                    }

                    accessibilityRole="button"

                    accessibilityLabel={item.title}

                    style={({ pressed }) => [

                        styles.card,

                        {
                            backgroundColor:
                                colors.surface,

                            borderColor:
                                colors.border,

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

                            {category?.emoji ?? "🍽️"}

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
                                color: colors.textSecondary
                            }}
                        >

                            {category?.title ??
                                item.category}

                        </Text>

                        <View style={styles.metadata}>

                            <Text
                                style={{
                                    color: colors.textSecondary
                                }}
                            >

                                ⏱ {item.durationMin} min

                            </Text>

                            <Text
                                style={[
                                    styles.difficulty,
                                    {
                                        color: colors.primary
                                    }
                                ]}
                            >

                                {item.difficulty}

                            </Text>

                        </View>

                    </View>

                    <Text
                        style={[
                            styles.arrow,
                            {
                                color: colors.primary
                            }
                        ]}
                    >

                        ›

                    </Text>

                </Pressable>
            )
        }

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

                        {results.length} recette(s)
                        pour « {query} »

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

                        Essayez un autre titre
                        ou un autre ingrédient.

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

    arrow: {

        fontSize: 26,

        lineHeight: 32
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
