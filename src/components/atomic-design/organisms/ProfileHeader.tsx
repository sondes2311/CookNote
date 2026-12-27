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

        <View
            style={[
                styles.container,
                {
                    backgroundColor: colors.surface,
                    borderColor: colors.border
                }
            ]}
        >
            {/* Bande colorée en haut */}
            <View
                style={[
                    styles.banner,
                    { backgroundColor: colors.primary }
                ]}
            />

            {/* Avatar centré sur la bande */}
            <View style={styles.avatarWrapper}>
                <View
                    style={[
                        styles.avatar,
                        {
                            backgroundColor: colors.primary,
                            borderColor: colors.surface
                        }
                    ]}
                >
                    <Text style={styles.initial}>
                        {initial}
                    </Text>
                </View>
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
        borderRadius: 20,
        borderWidth: StyleSheet.hairlineWidth,
        overflow: "hidden",
        alignItems: "center",
    },

    banner: {
        width: "100%",
        height: 72,
    },

    avatarWrapper: {
        marginTop: -40,
        marginBottom: spacing.sm,
    },

    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 4,
    },

    initial: {
        fontSize: 32,
        fontWeight: "700",
        color: "#FFFFFF"
    },

    info: {
        alignItems: "center",
        gap: 4,
        paddingBottom: spacing.xl,
        paddingHorizontal: spacing.xl,
    },

    name: {
        fontSize: 20,
        fontWeight: "700",
        textAlign: "center",
        letterSpacing: -0.2
    },

    email: {
        fontSize: 13,
        textAlign: "center"
    }
})

export default ProfileHeader