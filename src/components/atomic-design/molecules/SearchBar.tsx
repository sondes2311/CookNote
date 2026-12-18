import React from "react"

import {
    View,
    TextInput,
    Pressable,
    StyleSheet
} from "react-native"

import Text from "@/components/atomic-design/atoms/Text"

import { useTheme } from "@/theme/ThemeContext"

import {
    spacing,
    borderRadius
} from "@/theme/spacing"

import {
    typography
} from "@/theme/typography"

interface SearchBarProps {

    value: string

    onChangeText: (value: string) => void

    placeholder?: string
}

function SearchBar({

    value,

    onChangeText,

    placeholder = "Rechercher une recette..."

}: SearchBarProps) {

    const { colors } = useTheme()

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

            <Text style={styles.icon}>
                🔍
            </Text>

            <TextInput

                style={[
                    styles.input,
                    {
                        color: colors.text
                    }
                ]}

                value={value}

                onChangeText={onChangeText}

                placeholder={placeholder}

                placeholderTextColor={
                    colors.textSecondary
                }

                accessibilityLabel="Rechercher une recette"

                returnKeyType="search"

                autoCorrect={false}
            />

            {value.length > 0 && (

                <Pressable

                    onPress={() => onChangeText("")}

                    accessibilityRole="button"

                    accessibilityLabel="Effacer la recherche"

                    hitSlop={10}
                >

                    <Text
                        style={[
                            styles.clearIcon,
                            {
                                color: colors.textSecondary
                            }
                        ]}
                    >
                        ✕
                    </Text>

                </Pressable>

            )}

        </View>
    )
}

const styles = StyleSheet.create({

    container: {

        minHeight: 48,

        flexDirection: "row",

        alignItems: "center",

        borderWidth: 1,

        borderRadius: borderRadius.md,

        paddingHorizontal: spacing.md,

        gap: spacing.sm
    },

    icon: {

        fontSize: 18
    },

    clearIcon: {

        fontSize: 20
    },

    input: {

        flex: 1,

        fontSize: typography.fontSize.md,

        paddingVertical: spacing.md
    }
})

export default SearchBar