
import React from "react"

import {
    View,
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

    return (
        <View style={styles.container}>

            {/* Illustration de la recette */}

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

                <Text style={styles.foodEmoji}>

                    {category?.emoji ?? "🍽️"}

                </Text>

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

               <View style={styles.titleRow}>

    <Text
        style={[
            styles.title,
            {
                color: colors.text,
                flex: 1
            }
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

    container: {

        gap: spacing.lg
    },

    imageContainer: {

        height: 220,

        borderRadius: 24,

        alignItems: "center",

        justifyContent: "center"
    },

    foodEmoji: {

        fontSize: 90,

        lineHeight: 115
    },

    information: {

        gap: spacing.md
    },

    category: {

        fontSize: 13,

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

    fontSize: 28,

    lineHeight: 36,

    fontWeight: "700"
},

    metadata: {

        flexDirection: "row",

        gap: spacing.sm
    },

    infoCard: {

        flex: 1,

        minHeight: 105,

        borderWidth: 1,

        borderRadius: 16,

        paddingVertical: spacing.md,

        paddingHorizontal: spacing.xs,

        alignItems: "center",

        justifyContent: "center",

        gap: spacing.xs
    },

    icon: {

        fontSize: 24,

        lineHeight: 32
    },

    value: {

        fontSize: 15,

        fontWeight: "700",

        textAlign: "center"
    },

    label: {

        fontSize: 12,

        textAlign: "center"
    }
})

export default RecipeDetailHeader
