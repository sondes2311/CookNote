
import React from "react"

import {
    View,
    StyleSheet
} from "react-native"

import type {
    IngredientListProps
} from "@/types/IngredientList"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import { formatQuantity } from "@/utils/scaleQuantity"

import { getIngredientEmoji } from "@/utils/ingredientEmoji"

import Text from "@/components/atomic-design/atoms/Text"

function IngredientList(props: IngredientListProps) {

    const { ingredients } = props

    const { colors } = useTheme()

    return (
        <View style={styles.container}>

            {/* En-tête */}

            <View style={styles.header}>

                <Text
                    style={[
                        styles.title,
                        { color: colors.text }
                    ]}
                >
                    Ingrédients
                </Text>

                <Text
                    style={[
                        styles.counter,
                        { color: colors.textSecondary }
                    ]}
                >
                    {ingredients.length} ingrédient{ingredients.length > 1 ? "s" : ""}
                </Text>

            </View>

            {/* Grille */}

            {ingredients.length === 0 ? (

                <View style={styles.emptyContainer}>
                    <Text style={{ color: colors.textSecondary }}>
                        Aucun ingrédient disponible.
                    </Text>
                </View>

            ) : (

                <View style={styles.grid}>

                    {ingredients.map((ingredient, index) => (

                        <View
                            key={`${ingredient.name}-${index}`}
                            style={[
                                styles.card,
                                {
                                    backgroundColor: colors.surface,
                                    borderColor: colors.border
                                }
                            ]}
                        >
                            {/* Icône */}

                            <View
                                style={[
                                    styles.iconBox,
                                    { backgroundColor: colors.primary + "12" }
                                ]}
                            >
                                <Text style={styles.icon}>
                                    {getIngredientEmoji(ingredient.name)}
                                </Text>
                            </View>

                            {/* Quantité + nom */}

                            <View style={styles.info}>

                                <Text
                                    style={[
                                        styles.quantity,
                                        { color: colors.text }
                                    ]}
                                >
                                    {formatQuantity(ingredient.quantity)}{" "}{ingredient.unit}
                                </Text>

                                <Text
                                    style={[
                                        styles.name,
                                        { color: colors.textSecondary }
                                    ]}
                                >
                                    {ingredient.name}
                                </Text>

                            </View>

                        </View>

                    ))}

                </View>

            )}

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        gap: spacing.md
    },

    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },

    title: {
        fontSize: 20,
        fontWeight: "700"
    },

    counter: {
        fontSize: 13
    },

    // Grille 2 colonnes avec gap

    grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: spacing.sm
    },

    // Carte individuelle — ~50% moins le gap

    card: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        width: "47.5%",
        borderWidth: 1,
        borderRadius: 14,
        padding: spacing.md
    },

    iconBox: {
        width: 44,
        height: 44,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0
    },

    icon: {
        fontSize: 22,
        lineHeight: 28
    },

    info: {
        flex: 1,
        gap: 2
    },

    quantity: {
        fontSize: 14,
        fontWeight: "700",
        lineHeight: 20
    },

    name: {
        fontSize: 12,
        lineHeight: 16
    },

    emptyContainer: {
        padding: spacing.xl,
        alignItems: "center",
        justifyContent: "center"
    }
})

export default IngredientList
