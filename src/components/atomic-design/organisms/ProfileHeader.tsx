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

            <View
                style={[
                    styles.avatar,
                    {
                        backgroundColor: colors.primary
                    }
                ]}
            >

                <Text style={styles.initial}>

                    {initial}

                </Text>

            </View>

            <Text
                style={[
                    styles.name,
                    {
                        color: colors.text
                    }
                ]}
            >

                {name}

            </Text>

            <Text
                style={[
                    styles.email,
                    {
                        color: colors.textSecondary
                    }
                ]}
            >

                {email}

            </Text>

        </View>
    )
}

const styles = StyleSheet.create({

    container: {

        borderRadius: 24,

        borderWidth: 1,

        padding: spacing.xl,

        alignItems: "center",

        gap: spacing.sm
    },

    avatar: {

        width: 88,

        height: 88,

        borderRadius: 44,

        alignItems: "center",

        justifyContent: "center",

        marginBottom: spacing.sm
    },

    initial: {

        fontSize: 36,

        fontWeight: "700",

        color: "#FFFFFF"
    },

    name: {

        fontSize: 25,

        fontWeight: "700",

        textAlign: "center"
    },

    email: {

        fontSize: 14,

        textAlign: "center"
    }
})

export default ProfileHeader