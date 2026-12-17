
import React from "react"

import {
    Pressable,
    StyleSheet,
    View
} from "react-native"

import Text from "@/components/atomic-design/atoms/Text"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import type {
    CategoryCardProps
} from "@/types/CategoryCard"

function CategoryCard(props: CategoryCardProps) {

    const {
        category,
        onPress
    } = props

    const { colors, isDark } = useTheme()

    return (
        <Pressable

            onPress={() => onPress(category.id)}

            accessibilityRole="button"

            accessibilityLabel={category.title}

            style={({ pressed }) => [

                styles.card,

                {
                    backgroundColor: isDark
                        ? category.darkColor
                        : category.lightColor,

                    opacity: pressed ? 0.75 : 1,

                    transform: [
                        {
                            scale: pressed ? 0.97 : 1
                        }
                    ]
                }
            ]}
        >

            <View style={styles.iconContainer}>

                <Text style={styles.emoji}>

                    {category.emoji}

                </Text>

            </View>

            <Text
                style={[
                    styles.title,
                    {
                        color: colors.text
                    }
                ]}
            >

                {category.title}

            </Text>

        </Pressable>
    )
}

const styles = StyleSheet.create({

    card: {

        width: "100%",

        minHeight: 130,

        borderRadius: 20,

        alignItems: "center",

        justifyContent: "center",

        padding: spacing.lg,

        gap: spacing.md
    },

    iconContainer: {

        alignItems: "center",

        justifyContent: "center"
    },

    emoji: {

        fontSize: 42,

        lineHeight: 52
    },

    title: {

        fontSize: 14,

        fontWeight: "700",

        textAlign: "center"
    }
})

export default CategoryCard
