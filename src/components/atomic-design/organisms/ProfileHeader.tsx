import React from "react"

import {
    View,
    StyleSheet
} from "react-native"

import type {
    ProfileHeaderProps
} from "@/types/Profile"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

function ProfileHeader(props: ProfileHeaderProps) {

    const { name, email } = props

    const { colors } = useTheme()

    const initial =
        name.trim().charAt(0).toUpperCase() || "?"

    return (

        <View style={styles.container}>

            <View
                style={[
                    styles.avatar,
                    {
                        backgroundColor:
                            colors.primary + "18"
                    }
                ]}
            >

                <Text
                    style={[
                        styles.initial,
                        { color: colors.primary }
                    ]}
                >
                    {initial}
                </Text>

            </View>

            <View style={styles.info}>

                <Text
                    style={[
                        styles.name,
                        { color: colors.text }
                    ]}
                >
                    {name}
                </Text>

                <Text
                    style={[
                        styles.email,
                        { color: colors.textSecondary }
                    ]}
                >
                    {email}
                </Text>

            </View>

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        alignItems: "center",
        paddingVertical: spacing.lg,
        gap: spacing.md
    },

    avatar: {
        width: 90,
        height: 90,
        borderRadius: 45,
        alignItems: "center",
        justifyContent: "center"
    },

    initial: {
        fontSize: 36,
        fontWeight: "700"
    },

    info: {
        alignItems: "center",
        gap: spacing.xs
    },

    name: {
        fontSize: 24,
        fontWeight: "700",
        textAlign: "center"
    },

    email: {
        fontSize: 14,
        textAlign: "center"
    }
})

export default ProfileHeader