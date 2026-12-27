import React from "react"

import {
    View,
    Pressable,
    Image,
    StyleSheet
} from "react-native"

import type {
    JournalEntryCardProps
} from "@/types/JournalEntryCard"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

function JournalEntryCard(
    props: JournalEntryCardProps
) {

    const {
        entry,
        onPress
    } = props

    const { colors } = useTheme()

    const stars =

        "★".repeat(entry.rating) +

        "☆".repeat(5 - entry.rating)

    const date = new Date(
        entry.date
    ).toLocaleDateString("fr-FR")

    return (

        <Pressable

            accessibilityRole="button"

            accessibilityLabel={
                `${entry.recipeTitle}, ${entry.rating} étoiles`
            }

            onPress={() =>
                onPress(entry.id)
            }

            style={[
                styles.card,
                {

                    backgroundColor:
                        colors.surface,

                    borderColor:
                        colors.border
                }
            ]}
        >

            <View
                style={[
                    styles.imageContainer,
                    {
                        backgroundColor:
                            colors.border
                    }
                ]}
            >

                <Text style={styles.emoji}>

                    🍽️

                </Text>

                {entry.photoUri.trim() !== "" && (

                    <Image

                        source={{
                            uri: entry.photoUri
                        }}

                        style={styles.image}

                        resizeMode="cover"
                    />

                )}

            </View>

            <View style={styles.content}>

                <Text
                    style={[
                        styles.title,
                        {
                            color: colors.text
                        }
                    ]}
                >

                    {entry.recipeTitle}

                </Text>

                <Text muted>

                    📅 {date}

                </Text>

                <Text style={styles.stars}>

                    {stars}

                </Text>

                {entry.comment.trim() !== "" && (

                    <Text
                        muted
                        numberOfLines={2}
                    >

                        {entry.comment}

                    </Text>

                )}

            </View>

        </Pressable>
    )
}

const styles = StyleSheet.create({

    card: {

        borderWidth: 1,

        borderRadius: 16,

        overflow: "hidden",

        marginBottom: spacing.md
    },

    imageContainer: {

        height: 180,

        alignItems: "center",

        justifyContent: "center"
    },

    image: {

...StyleSheet.absoluteFill,
        width: "100%",

        height: "100%"
    },

    emoji: {

        fontSize: 64,

        lineHeight: 80
    },

    content: {

        padding: spacing.md,

        gap: spacing.sm
    },

    title: {

        fontSize: 20,

        fontWeight: "700"
    },

    stars: {

        fontSize: 23,

        color: "#F59E0B"
    }
})

export default JournalEntryCard