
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
                    Étapes de préparation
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
                            {
                                backgroundColor: colors.primary
                            }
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

                        <View style={styles.content}>

                            <Text style={[
                                styles.stepTitle,
                                { color: colors.primary }
                            ]}>
                                Étape {index + 1}
                            </Text>

                            <Text style={[
                                styles.description,
                                { color: colors.text }
                            ]}>
                                {step}
                            </Text>

                        </View>

                    </View>

                ))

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

    card: {
        flexDirection: "row",
        alignItems: "flex-start",
        borderWidth: 1,
        borderRadius: 16,
        padding: spacing.lg,
        gap: spacing.md
    },

    numberContainer: {
        width: 38,
        height: 38,
        borderRadius: 19,
        alignItems: "center",
        justifyContent: "center"
    },

    number: {
        fontSize: 17,
        fontWeight: "700"
    },

    content: {
        flex: 1,
        gap: spacing.sm
    },

    stepTitle: {
        fontSize: 15,
        fontWeight: "700"
    },

    description: {
        fontSize: 15,
        lineHeight: 24
    }
})

export default PreparationSteps
