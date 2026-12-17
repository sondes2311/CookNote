
import React from "react"

import {
    View,
    StyleSheet
} from "react-native"

import type {
    IngredientListProps
} from "@/types/IngredientList"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import {
    formatQuantity
} from "@/utils/scaleQuantity"

import Text from "@/components/atomic-design/atoms/Text"

function IngredientList(
    props: IngredientListProps
) {

    const {
        ingredients,
        servings
    } = props

    const { colors } = useTheme()

    return (
        <View style={styles.container}>

            {/* Titre de la section */}

            <View style={styles.header}>

                <Text
                    style={[
                        styles.title,
                        {
                            color: colors.text
                        }
                    ]}
                >
                    Ingrédients
                </Text>

                <Text
                    style={[
                        styles.counter,
                        {
                            color: colors.textSecondary
                        }
                    ]}
                >
                    {ingredients.length} ingrédient(s)
                </Text>

            </View>

            {/* Nombre de portions */}

            <View
                style={[
                    styles.servingsCard,
                    {
                        backgroundColor:
                            colors.surface,

                        borderColor:
                            colors.border
                    }
                ]}
            >

                <Text style={styles.servingsIcon}>
                    👥
                </Text>

                <Text
                    style={[
                        styles.servingsText,
                        {
                            color: colors.primary
                        }
                    ]}
                >
                    Quantités pour {servings}{" "}
                    {servings === 1
                        ? "personne"
                        : "personnes"}
                </Text>

            </View>

            {/* Liste des ingrédients */}

            {ingredients.length === 0 ? (

                <View style={styles.emptyContainer}>

                    <Text
                        style={{
                            color: colors.textSecondary,
                            textAlign: "center"
                        }}
                    >
                        Aucun ingrédient disponible.
                    </Text>

                </View>

            ) : (

                <View style={styles.list}>

                    {ingredients.map(
                        (ingredient, index) => (

                            <View
                                key={`${ingredient.name}-${index}`}

                                style={[
                                    styles.ingredientCard,
                                    {
                                        backgroundColor:
                                            colors.surface,

                                        borderColor:
                                            colors.border
                                    }
                                ]}
                            >

                                <View
                                    style={[
                                        styles.indicator,
                                        {
                                            backgroundColor:
                                                colors.primary
                                        }
                                    ]}
                                />

                                <Text
                                    style={[
                                        styles.ingredientName,
                                        {
                                            color: colors.text
                                        }
                                    ]}
                                >
                                    {ingredient.name}
                                </Text>

                                <Text
                                    style={[
                                        styles.quantity,
                                        {
                                            color: colors.primary
                                        }
                                    ]}
                                >
                                    {formatQuantity(
                                        ingredient.quantity
                                    )}{" "}
                                    {ingredient.unit}
                                </Text>

                            </View>

                        )
                    )}

                </View>

            )}

        </View>
    )
}

const styles = StyleSheet.create({

    container: {

        gap: spacing.lg
    },

    header: {

        flexDirection: "row",

        alignItems: "center",

        justifyContent: "space-between",

        flexWrap: "wrap",

        gap: spacing.sm
    },

    title: {

        fontSize: 22,

        fontWeight: "700"
    },

    counter: {

        fontSize: 12
    },

    servingsCard: {

        flexDirection: "row",

        alignItems: "center",

        borderWidth: 1,

        borderRadius: 12,

        padding: spacing.md,

        gap: spacing.md
    },

    servingsIcon: {

        fontSize: 22,

        lineHeight: 30
    },

    servingsText: {

        flex: 1,

        fontSize: 14,

        fontWeight: "600"
    },

    list: {

        gap: spacing.sm
    },

    ingredientCard: {

        flexDirection: "row",

        alignItems: "center",

        borderWidth: 1,

        borderRadius: 12,

        padding: spacing.lg,

        minHeight: 60,

        gap: spacing.md
    },

    indicator: {

        width: 8,

        height: 8,

        borderRadius: 4
    },

    ingredientName: {

        flex: 1,

        fontSize: 15,

        fontWeight: "500"
    },

    quantity: {

        fontSize: 14,

        fontWeight: "700",

        textAlign: "right",

        maxWidth: "45%"
    },

    emptyContainer: {

        padding: spacing.xl,

        alignItems: "center",

        justifyContent: "center"
    }
})

export default IngredientList
