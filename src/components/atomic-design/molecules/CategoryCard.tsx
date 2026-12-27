import React from "react"

import {
    Pressable,
    StyleSheet,
    View,
    Image
} from "react-native"

import Text from "@/components/atomic-design/atoms/Text"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import {
    getCategoryImage
} from "@/utils/recipeImages"

import type {
    CategoryCardProps
} from "@/types/CategoryCard"

function CategoryCard(
    props: CategoryCardProps
) {

    const {

        category,

        onPress

    } = props

    const {

        colors,

        isDark

    } = useTheme()

    const imageSource =
        getCategoryImage(category.id)

    return (

        <Pressable

            onPress={() =>
                onPress(category.id)
            }

            accessibilityRole="button"

            accessibilityLabel={category.title}

            style={({ pressed }) => [

                styles.card,

                {

                    backgroundColor:
                        colors.surface,

                    borderColor:
                        colors.border,

                    opacity:
                        pressed ? 0.8 : 1,

                    transform: [
                        {
                            scale:
                                pressed ? 0.97 : 1
                        }
                    ]
                }
            ]}
        >

            {/* Photo de la catégorie */}

            <View
                style={[
                    styles.imageContainer,
                    {

                        backgroundColor: isDark

                            ? category.darkColor

                            : category.lightColor
                    }
                ]}
            >

                {imageSource ? (

                    <Image

                        source={imageSource}

                        style={styles.image}

                        resizeMode="cover"
                    />

                ) : (

                    <Text style={styles.emoji}>

                        {category.emoji}

                    </Text>

                )}

            </View>

            {/* Titre de la catégorie */}

            <View style={styles.content}>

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

            </View>

        </Pressable>
    )
}

const styles = StyleSheet.create({

    card: {

        width: "100%",

        borderRadius: 18,

        borderWidth: StyleSheet.hairlineWidth,

        overflow: "hidden"
    },

    imageContainer: {

        width: "100%",

        aspectRatio: 1.4,

        alignItems: "center",

        justifyContent: "center",

        overflow: "hidden"
    },

    image: {

        width: "100%",

        height: "100%"
    },

    emoji: {

        fontSize: 40,

        lineHeight: 52
    },

    content: {

        minHeight: 48,

        alignItems: "center",

        justifyContent: "center",

        paddingHorizontal: spacing.sm,

        paddingVertical: spacing.md
    },

    title: {

        fontSize: 13,

        fontWeight: "600",

        textAlign: "center"
    }
})

export default CategoryCard