
import React from "react"

import {
    Pressable,
    StyleSheet
} from "react-native"

import Text from "@/components/atomic-design/atoms/Text"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import type {
    FilterChipProps
} from "@/types/RecipeFilters"

function FilterChip(props: FilterChipProps) {

    const {
        label,
        selected,
        onPress
    } = props

    const {
        colors,
        isDark
    } = useTheme()

    return (
        <Pressable

            onPress={onPress}

            accessibilityRole="button"

            accessibilityState={{
                selected
            }}

            style={({ pressed }) => [

                styles.chip,

                {
                    backgroundColor: selected

                        ? colors.primary

                        : colors.surface,

                    borderColor: selected

                        ? colors.primary

                        : colors.border,

                    opacity: pressed ? 0.7 : 1
                }
            ]}
        >

            <Text
                style={[
                    styles.label,

                    {
                        color: selected

                            ? (
                                isDark
                                    ? colors.background
                                    : colors.white
                            )

                            : colors.text
                    }
                ]}
            >

                {label}

            </Text>

        </Pressable>
    )
}

const styles = StyleSheet.create({

    chip: {

        borderWidth: 1,

        borderRadius: 24,

        minHeight: 40,

        paddingHorizontal: spacing.md,

        paddingVertical: spacing.sm,

        alignItems: "center",

        justifyContent: "center"
    },

    label: {

        fontSize: 13,

        fontWeight: "600"
    }
})

export default FilterChip
