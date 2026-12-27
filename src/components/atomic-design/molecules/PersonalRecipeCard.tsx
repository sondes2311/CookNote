import React from "react"

import {
    View,
    Image,
    Pressable,
    StyleSheet
} from "react-native"

import Svg, { Path } from "react-native-svg"

import type {
    PersonalRecipeCardProps
} from "@/types/PersonalRecipeCard"

import type { Difficulty } from "@/types/Recipe"

import { categories } from "@/constants/categories"
import { getRecipeImage } from "@/utils/recipeImages"
import { useTheme } from "@/theme/ThemeContext"
import { spacing } from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import FavoriteButton from "@/components/atomic-design/molecules/FavoriteButton"

const difficultyLabels: Record<Difficulty, string> = {
    facile: "Facile",
    moyen: "Moyen",
    difficile: "Difficile"
}

function PersonalRecipeCard(
    props: PersonalRecipeCardProps
) {

    const {
        recipe,
        onRecipePress,
        onEdit,
        onDelete
    } = props

    const { colors, isDark } = useTheme()

    const category = categories.find(
        item => item.id === recipe.category
    )

    const imageSource = getRecipeImage(recipe.image)

    return (
        <View
            style={[
                styles.container,
                {
                    backgroundColor: colors.surface,
                    borderColor: colors.border
                }
            ]}
        >

            {/* Contenu de la recette */}

            <Pressable
                onPress={() => onRecipePress(recipe.id)}
                accessibilityRole="button"
                accessibilityLabel={recipe.title}
                style={({ pressed }) => [
                    styles.recipeContent,
                    pressed && styles.pressed
                ]}
            >

                {/* Photo */}

                <View
                    style={[
                        styles.imageContainer,
                        {
                            backgroundColor: category
                                ? isDark
                                    ? category.darkColor
                                    : category.lightColor
                                : colors.background
                        }
                    ]}
                >

                    {imageSource ? (

                        <Image
                            source={imageSource}
                            style={styles.image}
                            resizeMode="cover"
                        />

                    ) : (

                        <Text style={styles.emoji}>
                            {category?.emoji ?? "🍽️"}
                        </Text>

                    )}

                </View>

                {/* Informations */}

                <View style={styles.details}>

                    <Text
                        numberOfLines={2}
                        style={[
                            styles.title,
                            { color: colors.text }
                        ]}
                    >
                        {recipe.title}
                    </Text>

                    <Text
                        style={[
                            styles.category,
                            { color: colors.textSecondary }
                        ]}
                    >
                        {category?.title ?? recipe.category}
                    </Text>

                    <View style={styles.durationRow}>

                        <Svg
                            width={14}
                            height={14}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke={colors.textSecondary}
                            strokeWidth={1.8}
                            strokeLinecap="round"
                        >
                            <Path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" />
                            <Path d="M12 6v6l4 2" />
                        </Svg>

                        <Text
                            style={[
                                styles.duration,
                                { color: colors.textSecondary }
                            ]}
                        >
                            {recipe.durationMin} min
                        </Text>

                    </View>

                    <View
                        style={[
                            styles.badge,
                            {
                                backgroundColor:
                                    `${colors.primary}18`
                            }
                        ]}
                    >

                        <Text
                            style={[
                                styles.badgeText,
                                { color: colors.primary }
                            ]}
                        >
                            {difficultyLabels[recipe.difficulty]}
                        </Text>

                    </View>

                </View>

            </Pressable>

            {/* Actions */}

            <View
                style={[
                    styles.actions,
                    { borderLeftColor: colors.border }
                ]}
            >

                <FavoriteButton recipeId={recipe.id} />

                {/* Modifier */}

                <Pressable
                    onPress={() => onEdit(recipe.id)}
                    accessibilityRole="button"
                    accessibilityLabel="Modifier la recette"
                    style={({ pressed }) => [
                        styles.actionButton,
                        pressed && styles.pressed
                    ]}
                >

                    <Svg
                        width={22}
                        height={22}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={colors.primary}
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <Path d="m16 3 5 5-12 12-6 1 1-6L16 3z" />
                        <Path d="m14 5 5 5" />
                    </Svg>

                </Pressable>

                {/* Supprimer */}

                <Pressable
                    onPress={() => onDelete(recipe.id)}
                    accessibilityRole="button"
                    accessibilityLabel="Supprimer la recette"
                    style={({ pressed }) => [
                        styles.actionButton,
                        pressed && styles.pressed
                    ]}
                >

                    <Svg
                        width={22}
                        height={22}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={colors.error}
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <Path d="M3 6h18" />
                        <Path d="M8 6V3h8v3" />
                        <Path d="M5 6l1 15h12l1-15" />
                        <Path d="M10 10v7M14 10v7" />
                    </Svg>

                </Pressable>

            </View>

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderRadius: 18,
        padding: spacing.sm,
        gap: spacing.sm
    },

    recipeContent: {
        flex: 1,
        minWidth: 0,
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md
    },

    imageContainer: {
        width: 90,
        height: 112,
        borderRadius: 12,
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center"
    },

    image: {
        width: "100%",
        height: "100%"
    },

    emoji: {
        fontSize: 32
    },

    details: {
        flex: 1,
        minWidth: 0,
        gap: spacing.xs
    },

    title: {
        fontSize: 16,
        fontWeight: "700",
        lineHeight: 21
    },

    category: {
        fontSize: 12
    },

    durationRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.xs
    },

    duration: {
        fontSize: 12
    },

    badge: {
        alignSelf: "flex-start",
        borderRadius: 20,
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs
    },

    badgeText: {
        fontSize: 11,
        fontWeight: "600"
    },

    actions: {
        alignItems: "center",
        justifyContent: "center",
        borderLeftWidth: StyleSheet.hairlineWidth,
        paddingLeft: spacing.xs
    },

    actionButton: {
        width: 44,
        height: 44,
        alignItems: "center",
        justifyContent: "center"
    },

    pressed: {
        opacity: 0.7
    }
})

export default PersonalRecipeCard