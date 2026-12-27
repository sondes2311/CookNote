import React from "react"

import {
    View,
    Pressable,
    StyleSheet
} from "react-native"

import Svg, { Path } from "react-native-svg"

import type {
    RecipeSegmentProps,
    RecipeSegmentValue
} from "@/types/RecipeSegment"

import { useTheme } from "@/theme/ThemeContext"
import { spacing } from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

function RecipeSegment(props: RecipeSegmentProps) {

    const {
        value,
        onChange,
        favoritesCount,
        personalCount
    } = props

    const { colors, isDark } = useTheme()

    const options: {
        label: string
        value: RecipeSegmentValue
    }[] = [

        {
            label: `Favoris (${favoritesCount})`,
            value: "favorites"
        },

        {
            label: `Créées par moi (${personalCount})`,
            value: "personal"
        }
    ]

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

                const isSelected = value === option.value

                const foregroundColor = isSelected
                    ? isDark
                        ? colors.background
                        : colors.white
                    : colors.primary

                return (
                    <Pressable
                        key={option.value}

                        onPress={() => onChange(option.value)}

                        accessibilityRole="tab"
                        accessibilityLabel={option.label}

                        accessibilityState={{
                            selected: isSelected
                        }}

                        style={[
                            styles.segment,
                            {
                                backgroundColor: isSelected
                                    ? colors.primary
                                    : colors.surface
                            }
                        ]}
                    >

                        <Svg
                            width={18}
                            height={18}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke={foregroundColor}
                            strokeWidth={1.8}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >

                            {option.value === "favorites" ? (

                                <Path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z" />

                            ) : (

                                <>
                                    <Path d="M6 13a5 5 0 1 1 3-9 4 4 0 0 1 6 0 5 5 0 1 1 3 9v8H6z" />
                                    <Path d="M6 17h12" />
                                </>

                            )}

                        </Svg>

                        <Text
                            style={[
                                styles.label,
                                { color: foregroundColor }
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
        borderRadius: 16,
        padding: spacing.xs,
        gap: spacing.xs
    },

    segment: {
        flex: 1,
        minHeight: 48,
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        padding: spacing.sm,
        gap: spacing.xs
    },

    label: {
        fontSize: 12,
        flexShrink: 1,
        fontWeight: "600",
        textAlign: "center"
    }
})

export default RecipeSegment