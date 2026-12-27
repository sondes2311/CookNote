
import React from "react"

import {
    View,
    Pressable,
    StyleSheet
} from "react-native"

import type {
    RecipeSegmentProps,
    RecipeSegmentValue
} from "@/types/RecipeSegment"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

const options: {
    label: string
    value: RecipeSegmentValue
}[] = [

    {
        label: "♡ Favoris",
        value: "favorites"
    },

    {
        label: "Mes créations",
        value: "personal"
    }
]

function RecipeSegment(props: RecipeSegmentProps) {

    const {
        value,
        onChange
    } = props

    const {
        colors,
        isDark
    } = useTheme()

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

            {options.map(option => {

                const isSelected =
                    value === option.value

                return (
                    <Pressable

                        key={option.value}

                        onPress={() =>
                            onChange(option.value)
                        }

                        accessibilityRole="tab"

                        accessibilityState={{
                            selected: isSelected
                        }}

                        style={[
                            styles.segment,
                            {
                                backgroundColor:
                                    isSelected
                                        ? colors.primary
                                        : colors.surface
                            }
                        ]}
                    >

                        <Text
                            style={[
                                styles.label,
                                {
                                    color: isSelected

                                        ? (
                                            isDark
                                                ? colors.background
                                                : colors.white
                                        )

                                        : colors.textSecondary
                                }
                            ]}
                        >
                            {option.label}
                        </Text>

                    </Pressable>
                )
            })}

        </View>
    )
}

const styles = StyleSheet.create({

    container: {

        flexDirection: "row",

        borderWidth: 1,

        borderRadius: 14,

        padding: spacing.xs,

        gap: spacing.xs
    },

    segment: {

        flex: 1,

        minHeight: 46,

        borderRadius: 10,

        alignItems: "center",

        justifyContent: "center",

        padding: spacing.sm
    },

    label: {

        fontSize: 14,

        fontWeight: "600",

        textAlign: "center"
    }
})

export default RecipeSegment
