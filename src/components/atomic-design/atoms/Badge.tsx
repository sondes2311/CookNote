import React from "react"

import {
    View,
    StyleSheet
} from "react-native"

import Text from "./Text"

import { useTheme } from "@/theme/ThemeContext"

import {
    spacing,
    borderRadius
} from "@/theme/spacing"

type BadgeVariant =
    | "success"
    | "warning"
    | "error"
    | "neutral"

interface BadgeProps {

    label: string

    variant?: BadgeVariant
}

function Badge({

    label,

    variant = "neutral"

}: BadgeProps) {

    const { colors } = useTheme()

    const badgeColors = {

        success: colors.success,

        warning: colors.warning,

        error: colors.error,

        neutral: colors.primary
    }

    const color = badgeColors[variant]

    return (

        <View
            style={[
                styles.badge,
                {
                    backgroundColor: `${color}20`
                }
            ]}
        >

            <Text

                variant="caption"

                style={[
                    styles.label,
                    {
                        color
                    }
                ]}
            >

                {label}

            </Text>

        </View>
    )
}

const styles = StyleSheet.create({

    badge: {

        alignSelf: "flex-start",

        paddingHorizontal: spacing.sm,

        paddingVertical: spacing.xs,

        borderRadius: borderRadius.full
    },

    label: {

        fontSize: 11,

        fontWeight: "600"
    }
})

export default Badge