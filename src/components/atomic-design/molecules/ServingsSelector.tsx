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

    const { colors, isDark } = useTheme()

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

            <Text
                style={[
                    styles.title,
                    {
                        color: colors.text
                    }
                ]}
            >
                Nombre de portions
            </Text>

            <View style={styles.selector}>

                {/* Bouton moins */}

                <Pressable

                    onPress={handleDecrease}

                    disabled={!canDecrease}

                    accessibilityRole="button"

                    accessibilityLabel="Diminuer les portions"

                    accessibilityState={{
                        disabled: !canDecrease
                    }}

                    style={[
                        styles.button,
                        {
                            backgroundColor: colors.primary
                        },
                        !canDecrease && styles.disabledButton
                    ]}
                >

                    <Text
                        style={[
                            styles.buttonText,
                            {
                                color: isDark
                                    ? colors.background
                                    : colors.white
                            }
                        ]}
                    >
                        −
                    </Text>

                </Pressable>

                {/* Nombre de portions */}

                <View style={styles.counter}>

                    <Text
                        style={[
                            styles.value,
                            {
                                color: colors.primary
                            }
                        ]}
                    >
                        {servings}
                    </Text>

                    <Text
                        style={[
                            styles.label,
                            {
                                color: colors.textSecondary
                            }
                        ]}
                    >
                        {servings === 1
                            ? "personne"
                            : "personnes"}
                    </Text>

                </View>

                {/* Bouton plus */}

                <Pressable

                    onPress={handleIncrease}

                    disabled={!canIncrease}

                    accessibilityRole="button"

                    accessibilityLabel="Augmenter les portions"

                    accessibilityState={{
                        disabled: !canIncrease
                    }}

                    style={[
                        styles.button,
                        {
                            backgroundColor: colors.primary
                        },
                        !canIncrease && styles.disabledButton
                    ]}
                >

                    <Text
                        style={[
                            styles.buttonText,
                            {
                                color: isDark
                                    ? colors.background
                                    : colors.white
                            }
                        ]}
                    >
                        +
                    </Text>

                </Pressable>

            </View>

            <Text
                style={[
                    styles.description,
                    {
                        color: colors.textSecondary
                    }
                ]}
            >
                Les quantités des ingrédients
                s'adaptent automatiquement.
            </Text>

            {servings !== originalServings && (

                <Pressable

                    onPress={handleReset}

                    accessibilityRole="button"

                    style={styles.resetButton}
                >

                    <Text
                        style={[
                            styles.resetText,
                            {
                                color: colors.primary
                            }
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

        borderWidth: 1,

        borderRadius: 16,

        padding: spacing.lg,

        gap: spacing.lg
    },

    title: {

        fontSize: 18,

        fontWeight: "700"
    },

    selector: {

        flexDirection: "row",

        alignItems: "center",

        justifyContent: "space-between",

        paddingHorizontal: spacing.lg
    },

    button: {

        width: 48,

        height: 48,

        borderRadius: 14,

        alignItems: "center",

        justifyContent: "center"
    },

    disabledButton: {

        opacity: 0.35
    },

    buttonText: {

        fontSize: 28,

        lineHeight: 36,

        fontWeight: "600"
    },

    counter: {

        alignItems: "center",

        gap: spacing.xs
    },

    value: {

        fontSize: 32,

        lineHeight: 40,

        fontWeight: "700"
    },

    label: {

        fontSize: 13
    },

    description: {

        fontSize: 13,

        lineHeight: 20,

        textAlign: "center"
    },

    resetButton: {

        alignSelf: "center",

        paddingVertical: spacing.sm
    },

    resetText: {

        fontSize: 13,

        fontWeight: "600"
    }
})

export default ServingsSelector