
import React, { useEffect } from "react"
import FavoriteButton from "@/components/atomic-design/molecules/FavoriteButton"
import {
    View,
        Image,

    Pressable,
    ActivityIndicator,
    StyleSheet
} from "react-native"

import type {
    Difficulty
} from "@/types/Recipe"
import {
    getRecipeImage
} from "@/utils/recipeImages"
import type {
    RandomRecipeProps
} from "@/types/RandomRecipe"

import { useRecipesStore } from "@/store/useRecipesStore"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import { categories } from "@/constants/categories"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

const difficultyLabels: Record<Difficulty, string> = {

    facile: "Facile",

    moyen: "Moyen",

    difficile: "Difficile"
}

function RandomRecipe(props: RandomRecipeProps) {

    const { onRecipePress } = props

    const { colors } = useTheme()

    const recipe = useRecipesStore(
        state => state.randomRecipe
    )

    const status = useRecipesStore(
        state => state.status
    )

    const error = useRecipesStore(
        state => state.error
    )

    const loadRandomRecipe = useRecipesStore(
        state => state.loadRandomRecipe
    )

    useEffect(() => {

        loadRandomRecipe()

    }, [loadRandomRecipe])

    const category = categories.find(
        item => item.id === recipe?.category
    )
const imageSource = recipe

    ? getRecipeImage(recipe.image)

    : undefined
    const isLoading = status === "loading"

    return (
        <View style={styles.container}>

            {/* Titre de la section */}

            <View style={styles.header}>

                <Text
                    style={[
                        styles.sectionTitle,
                        {
                            color: colors.text
                        }
                    ]}
                >
                    Inspiration du jour
                </Text>

                <Pressable

                    onPress={() => {
                        loadRandomRecipe()
                    }}

                    disabled={isLoading}

                    accessibilityRole="button"

                    accessibilityLabel="Choisir une autre recette"

                    style={[
                        styles.refreshButton,
                        {
                            backgroundColor: colors.surface
                        },
                        isLoading ? styles.loadingOpacity : styles.normalOpacity
                    ]}
                >

                    <Text
                        style={[
                            styles.refreshIcon,
                            {
                                color: colors.primary
                            }
                        ]}
                    >
                        ↻
                    </Text>

                </Pressable>

            </View>

            {/* Carte principale */}

            <View
                style={[
                    styles.card,
                    {
                        backgroundColor: colors.surface,
                        borderColor: colors.border
                    }
                ]}
            >

                {isLoading ? (

                    <View style={styles.stateContainer}>

                        <ActivityIndicator
                            size="large"
                            color={colors.primary}
                        />

                        <Text>
                            Recherche d'une recette...
                        </Text>

                    </View>

                ) : status === "error" ? (

                    <View style={styles.stateContainer}>

                        <Text style={styles.stateIcon}>
                            ⚠️
                        </Text>

                        <Text
                            style={[styles.centeredText, { color: colors.error }]}
                        >
                            {error ??
                                "Impossible de charger la recette."}
                        </Text>

                        <Button

                            title="Réessayer"

                            variant="secondary"

                            onPress={() => {
                                loadRandomRecipe()
                            }}
                        />

                    </View>

                ) : recipe ? (

                    <>

                        {/* Illustration locale provisoire */}

                        <Pressable

                            onPress={() =>
                                onRecipePress(recipe.id)
                            }

                            accessibilityRole="button"

                            style={[
                                styles.imagePlaceholder,
                                {
                                    backgroundColor:
                                        colors.background
                                }
                            ]}
                        >

                           {imageSource ? (

    <Image

        source={imageSource}

        style={styles.recipeImage}

        resizeMode="cover"
    />

) : (

    <Text style={styles.foodEmoji}>

        {category?.emoji ?? "🍽️"}

    </Text>

)}

                        </Pressable>

                        <View style={styles.content}>

                            <Text
                                style={[
                                    styles.category,
                                    {
                                        color: colors.primary
                                    }
                                ]}
                            >
                                {category?.title ??
                                    recipe.category}
                            </Text>

                      <View style={styles.recipeTitleRow}>

    <Text
        style={[
            styles.recipeTitle,
            styles.flexFill, { color: colors.text }
        ]}
    >
        {recipe.title}
    </Text>

    <FavoriteButton
        recipeId={recipe.id}
    />

</View>

                            <View style={styles.metadata}>

                                <Text
                                    style={{
                                        color: colors.textSecondary
                                    }}
                                >
                                    ⏱ {recipe.durationMin} min
                                </Text>

                                <Text
                                    style={{
                                        color: colors.textSecondary
                                    }}
                                >
                                    👥 {recipe.servings} pers.
                                </Text>

                                <View
                                    style={[
                                        styles.difficultyBadge,
                                        {
                                            backgroundColor:
                                                colors.background
                                         }
                                    ]}
                                >

                                    <Text
                                        style={[
                                            styles.difficulty,
                                            {
                                                color: colors.primary
                                            }
                                        ]}
                                    >
                                        {difficultyLabels[
                                            recipe.difficulty
                                        ]}
                                    </Text>

                                </View>

                            </View>

                            <Button

                                title="Découvrir la recette"

                                onPress={() =>
                                    onRecipePress(recipe.id)
                                }
                            />

                        </View>

                    </>

                ) : (

                    <View style={styles.stateContainer}>

                        <Text style={styles.stateIcon}>
                            🍽️
                        </Text>

                        <Text>
                            Aucune recette disponible.
                        </Text>

                        <Button

                            title="Actualiser"

                            variant="secondary"

                            onPress={() => {
                                loadRandomRecipe()
                            }}
                        />

                    </View>

                )}

            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    loadingOpacity: { opacity: 0.5 },
    normalOpacity: { opacity: 1 },

    centeredText: { textAlign: "center" },
    flexFill: { flex: 1 },


    container: {

        gap: spacing.md
    },

    header: {

        flexDirection: "row",

        alignItems: "center",

        justifyContent: "space-between"
    },

    sectionTitle: {

        fontSize: 20,

        fontWeight: "700"
    },

    refreshButton: {

        width: 42,

        height: 42,

        borderRadius: 14,

        alignItems: "center",

        justifyContent: "center"
    },

    refreshIcon: {

        fontSize: 28,

        lineHeight: 34
    },

    card: {

        borderWidth: 1,

        borderRadius: 20,

        overflow: "hidden"
    },

  imagePlaceholder: {

    height: 220,

    overflow: "hidden",

    alignItems: "center",

    justifyContent: "center"
},
recipeImage: {

    width: "100%",

    height: "100%"
},
    foodEmoji: {

        fontSize: 76,

        lineHeight: 96
    },

    content: {

        padding: spacing.lg,

        gap: spacing.md
    },

    category: {

        fontSize: 12,

        fontWeight: "600",

        textTransform: "uppercase"
    },

   recipeTitleRow: {

    flexDirection: "row",

    alignItems: "center",

    justifyContent: "space-between",

    gap: spacing.md
},

recipeTitle: {

    fontSize: 22,

    fontWeight: "700"
},

    metadata: {

        flexDirection: "row",

        alignItems: "center",

        flexWrap: "wrap",

        gap: spacing.md
    },

    difficultyBadge: {

        borderRadius: 20,

        paddingHorizontal: spacing.md,

        paddingVertical: spacing.xs
    },

    difficulty: {

        fontSize: 12,

        fontWeight: "600"
    },

    stateContainer: {

        minHeight: 200,

        alignItems: "center",

        justifyContent: "center",

        padding: spacing.xl,

        gap: spacing.lg
    },

    stateIcon: {

        fontSize: 40,

        lineHeight: 50
    }
})

export default RandomRecipe
