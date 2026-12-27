import React from "react"

import {
    View,
    Pressable,
    StyleSheet
} from "react-native"

import Svg, { Path } from "react-native-svg"

import type { StepFieldsProps } from "@/types/RecipeForm"

import { createEmptyStep } from "@/utils/recipeForm"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import Input from "@/components/atomic-design/atoms/Input"

function StepFields(props: StepFieldsProps) {

    const { steps, onChange } = props

    const { colors, isDark } = useTheme()

    function handleAdd() {

        onChange([
            ...steps,
            createEmptyStep()
        ])
    }

    function handleRemove(id: string) {

        onChange(
            steps.filter(step => step.id !== id)
        )
    }

    function handleUpdate(
        id: string,
        description: string
    ) {

        onChange(
            steps.map(step =>
                step.id === id

                    ? {
                        ...step,
                        description
                    }

                    : step
            )
        )
    }

    return (

        <View style={styles.container}>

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
                    Préparation
                </Text>

                <Pressable

                    onPress={handleAdd}

                    accessibilityRole="button"

                    accessibilityLabel="Ajouter une étape"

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

            {steps.map((step, index) => (

                <View
                    key={step.id}

                    style={[
                        styles.card,
                        {
                            backgroundColor: colors.surface,
                            borderColor: colors.border
                        }
                    ]}
                >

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

                    <View style={styles.stepContent}>

                        <Input

                            label={`Étape ${index + 1}`}

                            placeholder="Décrivez cette étape..."

                            value={step.description}

                            multiline

                            onChangeText={value =>
                                handleUpdate(step.id, value)
                            }
                        />

                    </View>

                    {steps.length > 1 && (

                        <Pressable

                            onPress={() => handleRemove(step.id)}

                            accessibilityRole="button"

                            accessibilityLabel={`Supprimer l'étape ${index + 1}`}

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
        flexDirection: "row",
        alignItems: "flex-start",
        padding: spacing.md,
        gap: spacing.sm,
        borderWidth: 1,
        borderRadius: 14
    },

    badge: {
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center"
    },

    badgeText: {
        fontSize: 13,
        fontWeight: "700"
    },

    stepContent: {
        flex: 1,
        minWidth: 0
    },

    deleteButton: {
        width: 44,
        height: 44,
        alignItems: "center",
        justifyContent: "center"
    }
})

export default StepFields