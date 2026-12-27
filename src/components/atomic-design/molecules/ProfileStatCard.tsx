import React from "react"

import {
    View,
    StyleSheet
} from "react-native"

import type {
    ProfileStatCardProps
} from "@/types/Profile"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

function ProfileStatCard(props: ProfileStatCardProps) {

    const {
        icon,
        label,
        value
    } = props

    const { colors } = useTheme()

    return (

        <View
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
                    styles.iconContainer,
                    {
                        backgroundColor: colors.primary + "18"
                    }
                ]}
            >

                <Text
                    style={[
                        styles.icon,
                        {
                            color: colors.primary
                        }
                    ]}
                >
                    {icon}
                </Text>

            </View>

            <Text
                style={[
                    styles.value,
                    {
                        color: colors.primary
                    }
                ]}
            >
                {value}
            </Text>

            <Text
                style={[
                    styles.label,
                    {
                        color: colors.textSecondary
                    }
                ]}
            >
                {label}
            </Text>

        </View>
    )
}

const styles = StyleSheet.create({

    card: {

        flex: 1,

        minHeight: 120,

        alignItems: "center",

        justifyContent: "center",

        borderRadius: 16,

        borderWidth: StyleSheet.hairlineWidth,

        padding: spacing.md,

        gap: 6
    },

    iconContainer: {

        width: 40,

        height: 40,

        borderRadius: 12,

        alignItems: "center",

        justifyContent: "center"
    },

    icon: {

        fontSize: 20,

        lineHeight: 26
    },

    value: {

        fontSize: 24,

        fontWeight: "700"
    },

    label: {

        fontSize: 11,

        textAlign: "center",

        textTransform: "uppercase",

        letterSpacing: 0.4
    }
})

export default ProfileStatCard