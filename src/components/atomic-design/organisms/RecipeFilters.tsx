
import React from "react"

import {
    View,
    Pressable,
    StyleSheet
} from "react-native"

import type {
    DifficultyFilter,
    DurationFilter,
    RecipeFiltersProps
} from "@/types/RecipeFilters"

import {
    hasActiveFilters
} from "@/utils/filterRecipes"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import FilterChip from "@/components/atomic-design/molecules/FilterChip"

const difficultyOptions: {
    label: string
    value: DifficultyFilter
}[] = [

    {
        label: "Toutes",
        value: "all"
    },

    {
        label: "Facile",
        value: "facile"
    },

    {
        label: "Moyen",
        value: "moyen"
    },

    {
        label: "Difficile",
        value: "difficile"
    }
]
const durationOptions: {
    label: string
    value: DurationFilter
}[] = [

    {
        label: "Toutes",
        value: null
    },

    {
        label: "≤ 15 min",
        value: 15
    },

    {
        label: "≤ 30 min",
        value: 30
    },

    {
        label: "≤ 60 min",
        value: 60
    }
]

function RecipeFilters(props: RecipeFiltersProps) {

    const {
        filters,
        onDifficultyChange,
        onDurationChange,
        onReset
    } = props

    const { colors } = useTheme()

    const isFiltered =
        hasActiveFilters(filters)

    return (
        <View style={styles.container}>

            <View style={styles.header}>

                <Text
                    style={[
                        styles.title,
                        {
                            color: colors.text
                        }
                    ]}
                >
                    Filtres
                </Text>

                {isFiltered && (

                    <Pressable
                        onPress={onReset}
                        accessibilityRole="button"
                    >

                        <Text
                            style={[
                                styles.reset,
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

            {/* Difficulté */}

            <View style={styles.group}>

                <Text
                    style={[
                        styles.label,
                        {
                            color: colors.textSecondary
                        }
                    ]}
                >
                    Difficulté
                </Text>

                <View style={styles.options}>

                    {difficultyOptions.map(option => (

                        <FilterChip

                            key={option.value}

                            label={option.label}

                            selected={
                                filters.difficulty ===
                                option.value
                            }

                            onPress={() =>
                                onDifficultyChange(
                                    option.value
                                )
                            }
                        />

                    ))}

                </View>

            </View>

            {/* Durée */}

            <View style={styles.group}>

                <Text
                    style={[
                        styles.label,
                        {
                            color: colors.textSecondary
                        }
                    ]}
                >
                    Durée maximale
                </Text>

                <View style={styles.options}>

                    {durationOptions.map(option => (

                        <FilterChip

                            key={String(option.value)}

                            label={option.label}

                            selected={
                                filters.maxDuration ===
                                option.value
                            }

                            onPress={() =>
                                onDurationChange(
                                    option.value
                                )
                            }
                        />

                    ))}

                </View>

            </View>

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

        fontSize: 17,

        fontWeight: "700"
    },

    reset: {

        fontSize: 12,

        fontWeight: "600"
    },

    group: {

        gap: spacing.sm
    },

    label: {

        fontSize: 13,

        fontWeight: "600"
    },

    options: {

        flexDirection: "row",

        flexWrap: "wrap",

        gap: spacing.sm
    }
})

export default RecipeFilters
