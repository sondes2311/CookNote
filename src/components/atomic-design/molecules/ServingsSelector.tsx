import React from "react"

import {
    View,
    Pressable,
    StyleSheet
} from "react-native"

import type {
    ServingsSelectorProps
} from "@/types/ServingsSelector"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

function ServingsSelector(
    props: ServingsSelectorProps
) {

    const {
        servings,
        originalServings,
        onServingsChange
    } = props

const { colors } = useTheme()
    const canDecrease = servings > 1

    const canIncrease = servings < 8

    function handleDecrease() {

        if (canDecrease) {
            onServingsChange(servings - 1)
        }
    }

    function handleIncrease() {

        if (canIncrease) {
            onServingsChange(servings + 1)
        }
    }

    function handleReset() {

        onServingsChange(originalServings)
    }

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
            {/* Label */}

            <Text
                style={[
                    styles.label,
                    { color: colors.textSecondary }
                ]}
            >
                Portions
            </Text>

            {/* Contrôle inline */}

            <View style={styles.control}>

                <Pressable
                    onPress={handleDecrease}
                    disabled={!canDecrease}
                    accessibilityRole="button"
                    accessibilityLabel="Diminuer les portions"
                    style={[
                        styles.btn,
                        {
                            backgroundColor: colors.background,
                            borderColor: colors.border
                        },
                        !canDecrease && styles.disabledButton
                    ]}
                >
                    <Text
                        style={[
                            styles.btnText,
                            { color: colors.text }
                        ]}
                    >
                        −
                    </Text>
                </Pressable>

                <Text
                    style={[
                        styles.value,
                        { color: colors.text }
                    ]}
                >
                    {servings}
                </Text>

                <Pressable
                    onPress={handleIncrease}
                    disabled={!canIncrease}
                    accessibilityRole="button"
                    accessibilityLabel="Augmenter les portions"
                    style={[
                        styles.btn,
                        {
                            backgroundColor: colors.background,
                            borderColor: colors.border
                        },
                        !canIncrease && styles.disabledButton
                    ]}
                >
                    <Text
                        style={[
                            styles.btnText,
                            { color: colors.text }
                        ]}
                    >
                        +
                    </Text>
                </Pressable>

            </View>

            {/* Reset si modifié */}

            {servings !== originalServings && (

                <Pressable
                    onPress={handleReset}
                    accessibilityRole="button"
                >
                    <Text
                        style={[
                            styles.resetText,
                            { color: colors.primary }
                        ]}
                    >
                        ↻ Réinitialiser
                    </Text>
                </Pressable>

            )}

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
        paddingHorizontal: spacing.lg,
        gap: spacing.md
    },

    label: {
        flex: 1,
        fontSize: 14,
        fontWeight: "600"
    },

    control: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md
    },

    btn: {
        width: 34,
        height: 34,
        borderRadius: 999,
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center"
    },

    disabledButton: {
        opacity: 0.35
    },

    btnText: {
        fontSize: 20,
        lineHeight: 26,
        fontWeight: "500"
    },

    value: {
        fontSize: 18,
        fontWeight: "700",
        minWidth: 28,
        textAlign: "center"
    },

    resetText: {
        fontSize: 13,
        fontWeight: "600"
    }
})

export default ServingsSelector
