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
                        backgroundColor: colors.background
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

        minHeight: 145,

        alignItems: "center",

        justifyContent: "center",

        borderRadius: 20,

        borderWidth: 1,

        padding: spacing.md,

        gap: spacing.sm
    },

    iconContainer: {

        width: 46,

        height: 46,

        borderRadius: 14,

        alignItems: "center",

        justifyContent: "center"
    },

    icon: {

        fontSize: 25,

        lineHeight: 32
    },

    value: {

        fontSize: 27,

        fontWeight: "700"
    },

    label: {

        fontSize: 12,

        textAlign: "center"
    }
})

export default ProfileStatCard