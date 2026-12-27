import React from "react"

import {
    View,
    Image,
    StyleSheet
} from "react-native"

import type {
    RecipeDetailHeaderProps
} from "@/types/RecipeDetailHeader"

import type {
    Difficulty
} from "@/types/Recipe"

import {
    categories
} from "@/constants/categories"

import {
    getRecipeImage
} from "@/utils/recipeImages"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import FavoriteButton from "@/components/atomic-design/molecules/FavoriteButton"

const difficultyLabels: Record<Difficulty, string> = {

    facile: "Facile",

    moyen: "Moyen",

    difficile: "Difficile"
}

function RecipeDetailHeader(
    props: RecipeDetailHeaderProps
) {

    const {

        recipe,

        servings = recipe.servings

    } = props

    const {

        colors,

        isDark

    } = useTheme()

    const category = categories.find(
        item => item.id === recipe.category
    )

    const imageSource =
        getRecipeImage(recipe.image)

    return (

        <View style={styles.container}>

            {/* Image de la recette */}

            <View
                style={[
                    styles.imageContainer,
                    {
                        backgroundColor: category

                            ? (
                                isDark

                                    ? category.darkColor

                                    : category.lightColor
                            )

                            : colors.surface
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

            </View>

            {/* Informations principales */}

            <View style={styles.information}>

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

                {/* Titre et favoris */}

                <View style={styles.titleRow}>

                    <Text
                        style={[
                            styles.title,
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

                    {/* Durée */}

                    <View
                        style={[
                            styles.infoCard,
                            {
                                backgroundColor:
                                    colors.surface,

                                borderColor:
                                    colors.border
                            }
                        ]}
                    >

                        <Text style={styles.icon}>
                            ⏱
                        </Text>

                        <Text
                            style={[
                                styles.value,
                                {
                                    color: colors.text
                                }
                            ]}
                        >

                            {recipe.durationMin} min

                        </Text>

                        <Text
                            style={[
                                styles.label,
                                {
                                    color:
                                        colors.textSecondary
                                }
                            ]}
                        >

                            Durée

                        </Text>

                    </View>

                    {/* Difficulté */}

                    <View
                        style={[
                            styles.infoCard,
                            {
                                backgroundColor:
                                    colors.surface,

                                borderColor:
                                    colors.border
                            }
                        ]}
                    >

                        <Text style={styles.icon}>
                            👨‍🍳
                        </Text>

                        <Text
                            style={[
                                styles.value,
                                {
                                    color: colors.text
                                }
                            ]}
                        >

                            {difficultyLabels[
                                recipe.difficulty
                            ]}

                        </Text>

                        <Text
                            style={[
                                styles.label,
                                {
                                    color:
                                        colors.textSecondary
                                }
                            ]}
                        >

                            Difficulté

                        </Text>

                    </View>

                    {/* Portions dynamiques */}

                    <View
                        style={[
                            styles.infoCard,
                            {
                                backgroundColor:
                                    colors.surface,

                                borderColor:
                                    colors.border
                            }
                        ]}
                    >

                        <Text style={styles.icon}>
                            👥
                        </Text>

                        <Text
                            style={[
                                styles.value,
                                {
                                    color: colors.text
                                }
                            ]}
                        >

                            {servings}

                        </Text>

                        <Text
                            style={[
                                styles.label,
                                {
                                    color:
                                        colors.textSecondary
                                }
                            ]}
                        >

                            {servings === 1

                                ? "Portion"

                                : "Portions"}

                        </Text>

                    </View>

                </View>

            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    flexFill: { flex: 1 },

    container: {
        gap: spacing.lg
    },

    imageContainer: {
        height: 240,
        borderRadius: 20,
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center"
    },

    recipeImage: {
        width: "100%",
        height: "100%"
    },

    foodEmoji: {
        fontSize: 90,
        lineHeight: 115
    },

    information: {
        gap: spacing.md
    },

    category: {
        fontSize: 12,
        fontWeight: "700",
        textTransform: "uppercase",
        letterSpacing: 1
    },

    titleRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: spacing.md
    },

    title: {
        fontSize: 26,
        lineHeight: 34,
        fontWeight: "700",
        letterSpacing: -0.3
    },

    metadata: {
        flexDirection: "row",
        gap: spacing.sm
    },

    infoCard: {
        flex: 1,
        minHeight: 90,
        borderWidth: StyleSheet.hairlineWidth,
        borderRadius: 14,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.xs,
        alignItems: "center",
        justifyContent: "center",
        gap: 4
    },

    icon: {
        fontSize: 18,
        lineHeight: 24
    },

    value: {
        fontSize: 14,
        fontWeight: "700",
        textAlign: "center"
    },

    label: {
        fontSize: 11,
        textAlign: "center",
        textTransform: "uppercase",
        letterSpacing: 0.3
    }
})

export default RecipeDetailHeader