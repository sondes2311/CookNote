import React from "react"

import {
    View,
    StyleSheet
} from "react-native"

import Svg, { Path } from "react-native-svg"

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

    function renderIcon() {

        switch (icon) {

            // Favoris

            case "♥":

                return (
                    <Path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
                )

            // Recettes créées

            case "▤":

                return (
                    <>
                        <Path d="M12 7c-3-3-7-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V5c-3-1-7-1-10 2Z" />
                        <Path d="M12 7v15" />
                    </>
                )

            // Plats réalisés

            case "✓":

                return (
                    <>
                        <Path d="M6 13.87A4 4 0 0 1 8.5 6.2a4 4 0 0 1 7 0A4 4 0 0 1 18 13.87V20H6Z" />
                        <Path d="M6 17h12" />
                    </>
                )

            // Note moyenne

            case "★":

                return (
                    <Path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
                )

            default:

                return null
        }
    }

    return (

        <View style={styles.card}>

            <Svg
                width={26}
                height={26}
                viewBox="0 0 24 24"
                fill="none"
                stroke={colors.primary}
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                {renderIcon()}
            </Svg>

            <Text
                style={[
                    styles.value,
                    { color: colors.primary }
                ]}
            >
                {value}
            </Text>

            <Text
                style={[
                    styles.label,
                    { color: colors.textSecondary }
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
        minHeight: 100,
        alignItems: "center",
        justifyContent: "center",
        padding: spacing.sm,
        gap: spacing.sm
    },

    value: {
        fontSize: 28,
        fontWeight: "700"
    },

    label: {
        fontSize: 13,
        textAlign: "center"
    }
})

export default ProfileStatCard