import React from "react"

import {
    View,
    Pressable,
    StyleSheet
} from "react-native"

import type {
    ShoppingItemRowProps
} from "@/types/ShoppingItemRow"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

function ShoppingItemRow(
    props: ShoppingItemRowProps
) {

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
                    backgroundColor:
                        colors.surface,

                    borderColor:
                        colors.border
                }
            ]}
        >

            <Pressable

                accessibilityRole="checkbox"

                accessibilityLabel={item.name}

                accessibilityState={{
                    checked: item.checked
                }}

                onPress={() =>
                    onToggle(item.id)
                }

                style={styles.content}
            >

                <View
                    style={[
                        styles.checkbox,
                        {
                            borderColor:
                                colors.primary,

                            backgroundColor:
                                item.checked
                                    ? colors.primary
                                    : "transparent"
                        }
                    ]}
                >

                    {item.checked && (

                        <Text
                            style={{
                                color: "#FFFFFF",

                                fontWeight: "700"
                            }}
                        >
                            ✓
                        </Text>

                    )}

                </View>

                <View style={styles.information}>

                    <Text
                        style={[
                            styles.name,
                            {
                                color: item.checked

                                    ? colors.textSecondary

                                    : colors.text,

                                textDecorationLine:
                                    item.checked

                                        ? "line-through"

                                        : "none"
                            }
                        ]}
                    >

                        {item.name}

                    </Text>

                    <Text
                        style={{
                            color:
                                colors.textSecondary
                        }}
                    >

                        {item.quantity} {item.unit}

                    </Text>

                </View>

            </Pressable>

            <Pressable

                accessibilityRole="button"

                accessibilityLabel={
                    `Supprimer ${item.name}`
                }

                onPress={() =>
                    onRemove(item.id)
                }

                style={styles.deleteButton}
            >

                <Text
                    style={{
                        color: colors.error,

                        fontSize: 22
                    }}
                >

                    ✕

                </Text>

            </Pressable>

        </View>
    )
}

const styles = StyleSheet.create({

    container: {

        flexDirection: "row",

        alignItems: "center",

        borderWidth: 1,

        borderRadius: 14,

        padding: spacing.md,

        marginBottom: spacing.sm
    },

    content: {

        flex: 1,

        flexDirection: "row",

        alignItems: "center",

        gap: spacing.md
    },

    checkbox: {

        width: 26,

        height: 26,

        borderWidth: 2,

        borderRadius: 7,

        alignItems: "center",

        justifyContent: "center"
    },

    information: {

        flex: 1,

        gap: spacing.xs
    },

    name: {

        fontWeight: "600",

        fontSize: 16
    },

    deleteButton: {

        minWidth: 44,

        minHeight: 44,

        alignItems: "center",

        justifyContent: "center"
    }
})

export default ShoppingItemRow