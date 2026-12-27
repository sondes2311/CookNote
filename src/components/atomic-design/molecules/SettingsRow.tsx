import React from "react"

import {
    View,
    Switch,
    StyleSheet
} from "react-native"

import type {
    SettingsRowProps
} from "@/types/Profile"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

function SettingsRow(props: SettingsRowProps) {

    const {
        icon,
        title,
        description,
        value,
        onValueChange
    } = props

    const { colors } = useTheme()

    return (

        <View style={styles.container}>

            <View
                style={[
                    styles.iconContainer,
                    {
                        backgroundColor: colors.primary + "18"
                    }
                ]}
            >

                <Text
                    style={[styles.arrowIcon, { color: colors.primary }]}
                >
                    {icon}
                </Text>

            </View>

            <View style={styles.information}>

                <Text style={styles.title}>
                    {title}
                </Text>

                {description && (

                    <Text
                        style={[
                            styles.description,
                            {
                                color: colors.textSecondary
                            }
                        ]}
                    >
                        {description}
                    </Text>
                )}

            </View>

            <Switch

                value={value}

                onValueChange={onValueChange}

                accessibilityLabel={title}

                trackColor={{
                    false: colors.border,
                    true: colors.secondary
                }}

                thumbColor={
                    value
                        ? colors.primary
                        : colors.white
                }
            />

        </View>
    )
}

const styles = StyleSheet.create({
    arrowIcon: { fontSize: 20 },

    container: {

        flexDirection: "row",

        alignItems: "center",

        gap: spacing.md,

        paddingVertical: spacing.md,

        paddingHorizontal: spacing.lg
    },

    iconContainer: {

        width: 38,

        height: 38,

        borderRadius: 10,

        alignItems: "center",

        justifyContent: "center"
    },

    information: {

        flex: 1,

        gap: 2
    },

    title: {

        fontSize: 15,

        fontWeight: "600"
    },

    description: {

        fontSize: 12,

        lineHeight: 17
    }
})

export default SettingsRow