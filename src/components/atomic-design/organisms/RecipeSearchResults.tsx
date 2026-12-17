
import React from "react"

import {
    View,
    FlatList,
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
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

import RecipeListCard from "@/components/atomic-design/molecules/RecipeListCard"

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
        ({ item }) => (

            <RecipeListCard
                recipe={item}
                onRecipePress={onRecipePress}
            />
        )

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
