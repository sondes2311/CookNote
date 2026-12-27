
import React from "react"

import {
    View,
    StyleSheet
} from "react-native"

import type {
    PreparationStepsProps
} from "@/types/PreparationSteps"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

function PreparationSteps(
    props: PreparationStepsProps
) {

    const { steps } = props

    const { colors, isDark } = useTheme()

    return (
        <View style={styles.container}>

            <View style={styles.header}>

                <Text style={[
                    styles.title,
                    { color: colors.text }
                ]}>
                    Préparation
                </Text>

                <Text style={{
                    color: colors.textSecondary
                }}>
                    {steps.length} étape(s)
                </Text>

            </View>

            {steps.length === 0 ? (

                <Text style={{
                    color: colors.textSecondary
                }}>
                    Aucune étape disponible.
                </Text>

            ) : (

                steps.map((step, index) => (

                    <View
                        key={`step-${index}`}
                        style={[
                            styles.card,
                            {
                                backgroundColor: colors.surface,
                                borderColor: colors.border
                            }
                        ]}
                    >
                        <View style={[
                            styles.numberContainer,
                            { backgroundColor: colors.primary }
                        ]}>
                            <Text style={[
                                styles.number,
                                {
                                    color: isDark
                                        ? colors.background
                                        : colors.white
                                }
                            ]}>
                                {index + 1}
                            </Text>
                        </View>

                        <Text style={[
                            styles.description,
                            { color: colors.text }
                        ]}>
                            {step}
                        </Text>

                    </View>

                ))

            )}

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        gap: spacing.sm
    },

    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: spacing.sm,
        marginBottom: spacing.xs
    },

    title: {
        fontSize: 20,
        fontWeight: "700"
    },

    card: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "transparent",
        borderWidth: 1,
        borderRadius: 14,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.lg,
        gap: spacing.md
    },

    numberContainer: {
        width: 32,
        height: 32,
        borderRadius: 999,
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0
    },

    number: {
        fontSize: 14,
        fontWeight: "700"
    },

    description: {
        flex: 1,
        fontSize: 14,
        lineHeight: 22
    }
})

export default PreparationSteps
