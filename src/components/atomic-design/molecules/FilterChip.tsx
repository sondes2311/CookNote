import React from "react"

import {
    Pressable,
    StyleSheet
} from "react-native"

import Text from "@/components/atomic-design/atoms/Text"
import { useTheme } from "@/theme/ThemeContext"
import { spacing } from "@/theme/spacing"
import type { FilterChipProps } from "@/types/RecipeFilters"

function FilterChip(props: FilterChipProps) {

    const { label, selected, onPress } = props
    const { colors, isDark } = useTheme()

    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            style={({ pressed }) => [
                styles.chip,
                {
                    backgroundColor: selected
                        ? colors.primary
                        : colors.background,
                    borderColor: selected
                        ? colors.primary
                        : colors.border,
                    opacity: pressed ? 0.75 : 1
                }
            ]}
        >
            <Text
                style={[
                    styles.label,
                    {
                        color: selected
                            ? (isDark ? colors.background : colors.white)
                            : colors.textSecondary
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
        borderRadius: 999,
        paddingHorizontal: spacing.sm,
        paddingVertical: 5,
        alignItems: "center",
        justifyContent: "center"
    },

    label: {
        fontSize: 12,
        fontWeight: "500",
        lineHeight: 16
    }
})

export default FilterChip
