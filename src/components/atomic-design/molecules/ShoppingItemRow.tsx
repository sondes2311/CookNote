import React from "react"

import {
    View,
    Pressable,
    StyleSheet
} from "react-native"

import type {
    ShoppingItemRowProps
} from "@/types/ShoppingItemRow"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

function ShoppingItemRow(props: ShoppingItemRowProps) {

    const {
        item,
        onToggle,
        onRemove
    } = props

    const { colors } = useTheme()

    return (
        <View
            style={[
                styles.container,
                {
                    backgroundColor: item.checked
                        ? colors.primary + "08"
                        : colors.surface,

                    borderColor: colors.border
                }
            ]}
        >
            <Pressable
                accessibilityRole="checkbox"
                accessibilityLabel={
                    `${item.name}, ${item.quantity} ${item.unit}`
                }
                accessibilityState={{
                    checked: item.checked
                }}
                onPress={() => onToggle(item.id)}
                style={styles.content}
            >

                {/* Case à cocher */}

                <View
                    style={[
                        styles.checkbox,
                        { borderColor: colors.primary },

                        item.checked
                            ? { backgroundColor: colors.primary }
                            : styles.uncheckedBox
                    ]}
                >
                    {item.checked && (
                        <Text style={styles.checkmark}>
                            ✓
                        </Text>
                    )}
                </View>

                {/* Nom de l'ingrédient */}

                <View style={styles.information}>

                    <Text
                        style={[
                            styles.name,
                            {
                                color: item.checked
                                    ? colors.textSecondary
                                    : colors.text
                            },
                            item.checked && styles.checkedName
                        ]}
                    >
                        {item.name}
                    </Text>

                </View>

                {/* Quantité */}

                <View
                    style={[
                        styles.quantityBadge,
                        {
                            backgroundColor:
                                colors.primary + "12"
                        },
                        item.checked && styles.checkedQuantity
                    ]}
                >
                    <Text
                        style={[
                            styles.quantity,
                            { color: colors.primary }
                        ]}
                    >
                        {item.quantity} {item.unit}
                    </Text>
                </View>

            </Pressable>

            {/* Suppression individuelle */}

            <Pressable
                onPress={() => onRemove(item.id)}

                accessibilityRole="button"

                accessibilityLabel={`Supprimer ${item.name}`}

                hitSlop={8}

                style={({ pressed }) => [
                    styles.deleteButton,
                    pressed && styles.pressed
                ]}
            >
                <Text
                    style={[
                        styles.deleteIcon,
                        { color: colors.error }
                    ]}
                >
                    ×
                </Text>

            </Pressable>

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: StyleSheet.hairlineWidth,
        borderRadius: 14,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.md,
        marginBottom: spacing.sm,
        gap: spacing.sm
    },

    content: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        minHeight: 32
    },

    information: {
        flex: 1
    },

    name: {
        fontSize: 15,
        fontWeight: "600"
    },

    checkedName: {
        textDecorationLine: "line-through"
    },

    checkbox: {
        width: 25,
        height: 25,
        borderWidth: 1.5,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center"
    },

    uncheckedBox: {
        backgroundColor: "transparent"
    },

    checkmark: {
        fontSize: 15,
        fontWeight: "700",
        color: "#FFFFFF"
    },

    quantityBadge: {
        borderRadius: 8,
        paddingVertical: spacing.xs,
        paddingHorizontal: spacing.sm
    },

    quantity: {
        fontSize: 13,
        fontWeight: "700"
    },

    checkedQuantity: {
        opacity: 0.55
    },

    deleteButton: {
        width: 36,
        height: 44,
        alignItems: "center",
        justifyContent: "center"
    },

    deleteIcon: {
        fontSize: 25,
        fontWeight: "400"
    },

    pressed: {
        opacity: 0.5
    }
})

export default ShoppingItemRow