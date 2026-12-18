import React from "react"

import {
    View,
    Image,
    Pressable,
    StyleSheet
} from "react-native"

import type {
    RecipeListCardProps
} from "@/types/RecipeListCard"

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

function RecipeListCard(
    props: RecipeListCardProps
) {

    const {
        recipe,
        onRecipePress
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
                    onRecipePress(recipe.id)
                }

                accessibilityRole="button"

                accessibilityLabel={recipe.title}

                style={({ pressed }) => [

                    styles.recipeContent,

                    {
                        opacity: pressed ? 0.7 : 1
                    }
                ]}
            >

                {/* Image de la recette */}

                <View
                    style={[
                        styles.image,
                        {
                            backgroundColor: category

                                ? (
                                    isDark

                                        ? category.darkColor

                                        : category.lightColor
                                )

                                : colors.background
                        }
                    ]}
                >

                    {imageSource ? (

                        <Image

                            source={imageSource}

                            style={styles.recipePhoto}

                            resizeMode="cover"
                        />

                    ) : (

                        <Text style={styles.emoji}>

                            {category?.emoji ?? "🍽️"}

                        </Text>

                    )}

                </View>

                {/* Informations de la recette */}

                <View style={styles.details}>

                    <Text
                        style={[
                            styles.title,
                            {
                                color: colors.text
                            }
                        ]}
                    >

                        {recipe.title}

                    </Text>

                    <Text
                        style={[
                            styles.category,
                            {
                                color:
                                    colors.textSecondary
                            }
                        ]}
                    >

                        {category?.title ??
                            recipe.category}

                    </Text>

                    {/* Durée et difficulté */}

                    <View style={styles.metadata}>

                        <Text
                            style={{
                                color:
                                    colors.textSecondary
                            }}
                        >

                            ⏱ {recipe.durationMin} min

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

                            {difficultyLabels[
                                recipe.difficulty
                            ]}

                        </Text>

                    </View>

                </View>

            </Pressable>

            {/* Gestion des favoris */}

            <FavoriteButton

                recipeId={recipe.id}
            />

        </View>
    )
}

const styles = StyleSheet.create({

    card: {

        flexDirection: "row",

        alignItems: "center",

        borderWidth: 1,

        borderRadius: 16,

        padding: spacing.md,

        gap: spacing.sm
    },

    recipeContent: {

        flex: 1,

        flexDirection: "row",

        alignItems: "center",

        gap: spacing.md
    },

    image: {

        width: 70,

        height: 85,

        borderRadius: 12,

        overflow: "hidden",

        alignItems: "center",

        justifyContent: "center"
    },

    recipePhoto: {

        width: "100%",

        height: "100%"
    },

    emoji: {

        fontSize: 36,

        lineHeight: 48
    },

    details: {

        flex: 1,

        gap: spacing.xs
    },

    title: {

        fontSize: 16,

        fontWeight: "700"
    },

    category: {

        fontSize: 12
    },

    metadata: {

        flexDirection: "row",

        flexWrap: "wrap",

        gap: spacing.sm
    },

    difficulty: {

        fontSize: 12,

        fontWeight: "600"
    }
})

export default RecipeListCard