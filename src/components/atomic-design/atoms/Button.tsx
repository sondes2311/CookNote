import React from "react"

import {
    Pressable,
    Text,
    ActivityIndicator,
    StyleSheet,
    View
} from "react-native"

import { useTheme } from "@/theme/ThemeContext"
import { spacing } from "@/theme/spacing"
import { typography } from "@/theme/typography"

type ButtonVariant = "primary" | "secondary" | "danger"

interface ButtonProps {
    title: string
    onPress: () => void
    variant?: ButtonVariant
    disabled?: boolean
    loading?: boolean
}

export default function Button({
    title,
    onPress,
    variant = "primary",
    disabled = false,
    loading = false
}: ButtonProps) {

    const { colors, isDark } = useTheme()

    const backgroundColor =
        variant === "danger"
            ? colors.error
            : variant === "secondary"
                ? "transparent"
                : colors.primary

    const textColor =
        variant === "secondary"
            ? colors.primary
            : variant === "danger"
                ? isDark ? "#121A16" : colors.white
                : isDark
                    ? colors.background
                    : colors.white

    const borderColor =
        variant === "secondary"
            ? colors.border
            : backgroundColor

    const isDisabled = disabled || loading

    return (
        <Pressable
            onPress={onPress}
            disabled={isDisabled}
            accessibilityRole="button"
            accessibilityState={{ disabled: isDisabled, busy: loading }}
            style={({ pressed }) => [
                styles.button,
                {
                    backgroundColor,
                    borderColor,
                    opacity: isDisabled ? 0.45 : pressed ? 0.82 : 1
                }
            ]}
        >
            {loading ? (
                <View style={styles.row}>
                    <ActivityIndicator size="small" color={textColor} />
                    <Text style={[styles.text, { color: textColor }]}>
                        Chargement...
                    </Text>
                </View>
            ) : (
                <Text style={[styles.text, { color: textColor }]}>
                    {title}
                </Text>
            )}
        </Pressable>
    )
}

const styles = StyleSheet.create({

    button: {
        height: 48,
        paddingHorizontal: spacing.xl,
        borderRadius: 999,
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center"
    },

    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm
    },

    text: {
        fontSize: typography.fontSize.md,
        fontWeight: "600",
        letterSpacing: 0.1
    }
})
