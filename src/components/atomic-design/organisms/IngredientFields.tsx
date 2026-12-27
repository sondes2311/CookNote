import React from "react"

import {
    View,
    Pressable,
    StyleSheet
} from "react-native"

import Svg, { Path } from "react-native-svg"

import type {
    IngredientFieldsProps
} from "@/types/RecipeForm"

import { createEmptyIngredient } from "@/utils/recipeForm"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import Input from "@/components/atomic-design/atoms/Input"

function IngredientFields(props: IngredientFieldsProps) {

    const { ingredients, onChange } = props

    const { colors, isDark } = useTheme()

    function handleAdd() {

        onChange([
            ...ingredients,
            createEmptyIngredient()
        ])
    }

    function handleRemove(id: string) {

        onChange(
            ingredients.filter(
                ingredient => ingredient.id !== id
            )
        )
    }

    function handleUpdate(
        id: string,
        field: "name" | "quantity" | "unit",
        value: string
    ) {

        onChange(
            ingredients.map(ingredient =>

                ingredient.id === id

                    ? {
                        ...ingredient,
                        [field]: value
                    }

                    : ingredient
            )
        )
    }

    return (

        <View style={styles.container}>

            {/* Titre et ajout */}

            <View
                style={[
                    styles.sectionHeader,
                    { backgroundColor: `${colors.primary}15` }
                ]}
            >

                <Text
                    style={[
                        styles.sectionTitle,
                        { color: colors.primary }
                    ]}
                >
                    Ingrédients
                </Text>

                <Pressable

                    onPress={handleAdd}

                    accessibilityRole="button"

                    accessibilityLabel="Ajouter un ingrédient"

                    style={[
                        styles.addButton,
                        {
                            borderColor: colors.primary,
                            backgroundColor: colors.surface
                        }
                    ]}
                >

                    <Svg
                        width={17}
                        height={17}
                        viewBox="0 0 24 24"
                        stroke={colors.primary}
                        strokeWidth={2}
                        strokeLinecap="round"
                    >
                        <Path d="M12 5v14M5 12h14" />
                    </Svg>

                    <Text
                        style={[
                            styles.addText,
                            { color: colors.primary }
                        ]}
                    >
                        Ajouter
                    </Text>

                </Pressable>

            </View>

            {ingredients.map((ingredient, index) => (

                <View
                    key={ingredient.id}

                    style={[
                        styles.card,
                        {
                            backgroundColor: colors.surface,
                            borderColor: colors.border
                        }
                    ]}
                >

                    <View style={styles.cardHeader}>

                        <View
                            style={[
                                styles.badge,
                                { backgroundColor: colors.primary }
                            ]}
                        >

                            <Text
                                style={[
                                    styles.badgeText,
                                    {
                                        color: isDark
                                            ? colors.background
                                            : colors.white
                                    }
                                ]}
                            >
                                {index + 1}
                            </Text>

                        </View>

                        <Text
                            style={[
                                styles.cardTitle,
                                { color: colors.text }
                            ]}
                        >
                            Ingrédient {index + 1}
                        </Text>

                        {ingredients.length > 1 && (

                            <Pressable

                                onPress={() =>
                                    handleRemove(ingredient.id)
                                }

                                accessibilityRole="button"

                                accessibilityLabel={`Supprimer l'ingrédient ${index + 1}`}

                                style={styles.deleteButton}
                            >

                                <Svg
                                    width={21}
                                    height={21}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke={colors.error}
                                    strokeWidth={1.8}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <Path d="M3 6h18M8 6V3h8v3" />
                                    <Path d="M5 6l1 15h12l1-15" />
                                    <Path d="M10 10v7M14 10v7" />
                                </Svg>

                            </Pressable>

                        )}

                    </View>

                    <Input
                        label="Nom"
                        placeholder="Ex : Farine"
                        value={ingredient.name}

                        onChangeText={value =>
                            handleUpdate(
                                ingredient.id,
                                "name",
                                value
                            )
                        }
                    />

                    <View style={styles.fieldsRow}>

                        <View style={styles.field}>

                            <Input
                                label="Quantité"
                                placeholder="200"
                                keyboardType="decimal-pad"
                                value={ingredient.quantity}

                                onChangeText={value =>
                                    handleUpdate(
                                        ingredient.id,
                                        "quantity",
                                        value
                                    )
                                }
                            />

                        </View>

                        <View style={styles.field}>

                            <Input
                                label="Unité"
                                placeholder="g, ml, pièce"
                                value={ingredient.unit}

                                onChangeText={value =>
                                    handleUpdate(
                                        ingredient.id,
                                        "unit",
                                        value
                                    )
                                }
                            />

                        </View>

                    </View>

                </View>

            ))}

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        gap: spacing.md
    },

    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: spacing.sm,
        borderRadius: 12,
        gap: spacing.sm
    },

    sectionTitle: {
        fontSize: 17,
        fontWeight: "700",
        flex: 1
    },

    addButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.xs,
        minHeight: 40,
        paddingHorizontal: spacing.sm,
        borderWidth: 1,
        borderRadius: 10
    },

    addText: {
        fontSize: 12,
        fontWeight: "600"
    },

    card: {
        padding: spacing.md,
        gap: spacing.sm,
        borderWidth: 1,
        borderRadius: 14
    },

    cardHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm
    },

    badge: {
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center"
    },

    badgeText: {
        fontSize: 12,
        fontWeight: "700"
    },

    cardTitle: {
        flex: 1,
        fontSize: 14,
        fontWeight: "600"
    },

    deleteButton: {
        width: 44,
        height: 44,
        alignItems: "center",
        justifyContent: "center"
    },

    fieldsRow: {
        flexDirection: "row",
        gap: spacing.sm
    },

    field: {
        flex: 1,
        minWidth: 0
    }
})

export default IngredientFields