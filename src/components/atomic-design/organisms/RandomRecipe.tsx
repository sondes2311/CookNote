
import React, { useEffect } from "react"

import {
    View,
    Image,
    Pressable,
    ActivityIndicator,
    StyleSheet
} from "react-native"

import type { Difficulty } from "@/types/Recipe"

import { getRecipeImage } from "@/utils/recipeImages"

import type { RandomRecipeProps } from "@/types/RandomRecipe"

import { useRecipesStore } from "@/store/useRecipesStore"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import { categories } from "@/constants/categories"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

import FavoriteButton from "@/components/atomic-design/molecules/FavoriteButton"

const difficultyLabels: Record<Difficulty, string> = {
    facile: "Facile",
    moyen: "Moyen",
    difficile: "Difficile"
}

function RandomRecipe(props: RandomRecipeProps) {

    const { onRecipePress } = props

    const { colors } = useTheme()

    const recipe = useRecipesStore(state => state.randomRecipe)
    const status = useRecipesStore(state => state.status)
    const error = useRecipesStore(state => state.error)
    const loadRandomRecipe = useRecipesStore(state => state.loadRandomRecipe)

    useEffect(() => {
        loadRandomRecipe()
    }, [loadRandomRecipe])

    const category = categories.find(item => item.id === recipe?.category)
    const imageSource = recipe ? getRecipeImage(recipe.image) : undefined
    const isLoading = status === "loading"

    return (
        <View style={styles.container}>

            {/* Titre section */}

            <Text
                style={[
                    styles.sectionTitle,
                    { color: colors.text }
                ]}
            >
                Recette du jour
            </Text>

            {/* Carte */}

            <View
                style={[
                    styles.card,
                    { borderColor: colors.border }
                ]}
            >

                {isLoading ? (

                    <View
                        style={[
                            styles.stateContainer,
                            { backgroundColor: colors.surface }
                        ]}
                    >
                        <ActivityIndicator size="large" color={colors.primary} />
                        <Text>Recherche d'une recette...</Text>
                    </View>

                ) : status === "error" ? (

                    <View
                        style={[
                            styles.stateContainer,
                            { backgroundColor: colors.surface }
                        ]}
                    >
                        <Text style={styles.stateIcon}>⚠️</Text>
                        <Text style={[styles.centeredText, { color: colors.error }]}>
                            {error ?? "Impossible de charger la recette."}
                        </Text>
                        <Button
                            title="Réessayer"
                            variant="secondary"
                            onPress={loadRandomRecipe}
                        />
                    </View>

                ) : recipe ? (

                    <>
                        {/* Image + tout en overlay */}

                        <Pressable
                            onPress={() => onRecipePress(recipe.id)}
                            accessibilityRole="button"
                            style={[
                                styles.imageContainer,
                                { backgroundColor: colors.background }
                            ]}
                        >
                            {/* Image */}

                            {imageSource ? (
                                <Image
                                    source={imageSource}
                                    style={styles.image}
                                    resizeMode="cover"
                                />
                            ) : (
                                <Text style={styles.foodEmoji}>
                                    {category?.emoji ?? "🍽️"}
                                </Text>
                            )}

                            {/* Dégradé sombre en bas */}

                            <View style={styles.overlay} />

                            {/* Favori haut droite */}

                            <View style={styles.favoritePosition}>
                                <View
                                    style={[
                                        styles.favoriteCircle,
                                        styles.lightOverlay
                                    ]}
                                >
                                    <FavoriteButton recipeId={recipe.id} />
                                </View>
                            </View>

                            {/* Badges + titre en bas */}

                            <View style={styles.bottomOverlay}>

                                {/* Badges */}

                                <View style={styles.badgeRow}>
                                    <View
                                        style={[
                                            styles.badge,
                                         styles.badgeBackground
                                        ]}
                                    >
                                        <Text style={styles.badgeText}>
                                            {difficultyLabels[recipe.difficulty]}
                                        </Text>
                                    </View>

                                    <View
                                        style={[
                                            styles.badge,
                                            { backgroundColor: "rgba(255,255,255,0.90)" }
                                        ]}
                                    >
                                        <Text style={styles.badgeText}>
                                            ◷ {recipe.durationMin} min
                                        </Text>
                                    </View>

                                    <View
                                        style={[
                                            styles.badge,
                                            { backgroundColor: "rgba(255,255,255,0.90)" }
                                        ]}
                                    >
                                        <Text style={styles.badgeText}>
                                            👥 {recipe.servings} pers.
                                        </Text>
                                    </View>
                                </View>

                                {/* Titre */}

                                <Text style={styles.recipeTitle}>
                                    {recipe.title}
                                </Text>

                            </View>

                        </Pressable>

                        {/* Bouton Tirer une autre */}

                        <Pressable
                            onPress={loadRandomRecipe}
                            disabled={isLoading}
                            accessibilityRole="button"
                            style={({ pressed }) => [
                                styles.tirerButton,
                                {
                                    backgroundColor: colors.surface,
                                    borderColor: colors.border,
                                    opacity: pressed ? 0.7 : 1
                                }
                            ]}
                        >
                            <Text style={styles.tirerIcon}>↻</Text>
                            <Text
                                style={[
                                    styles.tirerText,
                                    { color: colors.text }
                                ]}
                            >
                                Tirer une autre recette
                            </Text>
                        </Pressable>

                    </>

                ) : (

                    <View
                        style={[
                            styles.stateContainer,
                            { backgroundColor: colors.surface }
                        ]}
                    >
                        <Text style={styles.stateIcon}>🍽️</Text>
                        <Text>Aucune recette disponible.</Text>
                        <Button
                            title="Actualiser"
                            variant="secondary"
                            onPress={loadRandomRecipe}
                        />
                    </View>

                )}

            </View>

        </View>
    )
}

const styles = StyleSheet.create({
lightOverlay: {
    backgroundColor: "rgba(255,255,255,0.92)"
},

badgeBackground: {
    backgroundColor: "rgba(255,255,255,0.90)"
},
    centeredText: { textAlign: "center" },

    container: {
        gap: spacing.sm
    },

    sectionTitle: {
        fontSize: 17,
        fontWeight: "700",
        letterSpacing: -0.2
    },

    card: {
        borderWidth: StyleSheet.hairlineWidth,
        borderRadius: 20,
        overflow: "hidden"
    },

    // Image

    imageContainer: {
        height: 220,
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center"
    },

    image: {
        position: "absolute",
        width: "100%",
        height: "100%"
    },

    foodEmoji: {
        fontSize: 72,
        lineHeight: 90
    },

    // Dégradé bas

    overlay: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 130,
        backgroundColor: "rgba(0,0,0,0.42)"
    },

    // Favori haut droite

    favoritePosition: {
        position: "absolute",
        top: spacing.md,
        right: spacing.md
    },

    favoriteCircle: {
        width: 44,
        height: 44,
        borderRadius: 999,
        alignItems: "center",
        justifyContent: "center"
    },

    // Bas de l'image

    bottomOverlay: {
        position: "absolute",
        bottom: spacing.lg,
        left: spacing.lg,
        right: spacing.lg,
        gap: spacing.sm
    },

    badgeRow: {
        flexDirection: "row",
        gap: spacing.sm
    },

    badge: {
        borderRadius: 999,
        paddingHorizontal: spacing.md,
        paddingVertical: 5
    },

    badgeText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#1A1A1A"
    },

    recipeTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "#FFFFFF",
        letterSpacing: -0.2
    },

    // Bouton Tirer

    tirerButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.sm,
        paddingVertical: spacing.md,
        borderTopWidth: StyleSheet.hairlineWidth
    },

    tirerIcon: {
        fontSize: 16,
        color: "#555"
    },

    tirerText: {
        fontSize: 14,
        fontWeight: "600"
    },

    // États

    stateContainer: {
        minHeight: 160,
        borderRadius: 20,
        alignItems: "center",
        justifyContent: "center",
        padding: spacing.xl,
        gap: spacing.md
    },

    stateIcon: {
        fontSize: 36,
        lineHeight: 46
    }
})

export default RandomRecipe
