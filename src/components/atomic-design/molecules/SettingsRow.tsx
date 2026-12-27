import React from "react"

import {
    View,
    Switch,
    StyleSheet
} from "react-native"

import Svg, { Path } from "react-native-svg"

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
                        backgroundColor:
                            colors.primary + "12"
                    }
                ]}
            >

                <Svg
                    width={23}
                    height={23}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={colors.primary}
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >

                    {icon === "☾" ? (

                        <Path d="M20.9 13.3A9 9 0 1 1 10.7 3.1a7 7 0 0 0 10.2 10.2Z" />

                    ) : (

                        <>
                            <Path d="M12 8v4" />

                            <Path d="M12 16h.01" />

                            <Path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
                        </>

                    )}

                </Svg>

            </View>

            <View style={styles.information}>

                <Text
                    style={[
                        styles.title,
                        { color: colors.text }
                    ]}
                >
                    {title}
                </Text>

                {description && (

                    <Text
                        style={[
                            styles.description,
                            { color: colors.textSecondary }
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
                    true: colors.primary
                }}

                thumbColor={colors.white}
            />

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.md
    },

    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center"
    },

    information: {
        flex: 1,
        gap: spacing.xs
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