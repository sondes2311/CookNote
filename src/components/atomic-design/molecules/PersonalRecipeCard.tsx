
import React from "react"

import {
    View,
    Pressable,
    StyleSheet
} from "react-native"

import type {
    PersonalRecipeCardProps
} from "@/types/PersonalRecipeCard"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import RecipeListCard from "@/components/atomic-design/molecules/RecipeListCard"

function PersonalRecipeCard(
    props: PersonalRecipeCardProps
) {

    const {
        recipe,
        onRecipePress,
        onEdit,
        onDelete
    } = props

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

            <RecipeListCard

                recipe={recipe}

                onRecipePress={onRecipePress}
            />

            <View style={styles.actions}>

                <Pressable

                    onPress={() =>
                        onEdit(recipe.id)
                    }

                    accessibilityRole="button"

                    accessibilityLabel="Modifier la recette"

                    style={[
                        styles.actionButton,
                        {
                            borderColor: colors.border,

                            backgroundColor:
                                colors.background
                        }
                    ]}
                >

                    <Text
                        style={[
                            styles.actionText,
                            {
                                color: colors.primary
                            }
                        ]}
                    >
                        ✎ Modifier
                    </Text>

                </Pressable>

                <Pressable

                    onPress={() =>
                        onDelete(recipe.id)
                    }

                    accessibilityRole="button"

                    accessibilityLabel="Supprimer la recette"

                    style={[
                        styles.actionButton,
                        {
                            borderColor: colors.error
                        }
                    ]}
                >

                    <Text
                        style={[
                            styles.actionText,
                            {
                                color: colors.error
                            }
                        ]}
                    >
                        Supprimer
                    </Text>

                </Pressable>

            </View>

        </View>
    )
}

const styles = StyleSheet.create({

    container: {

        borderWidth: 1,

        borderRadius: 16,

        padding: spacing.sm,

        gap: spacing.sm
    },

    actions: {

        flexDirection: "row",

        gap: spacing.sm
    },

    actionButton: {

        flex: 1,

        minHeight: 42,

        borderWidth: 1,

        borderRadius: 10,

        padding: spacing.sm,

        alignItems: "center",

        justifyContent: "center"
    },

    actionText: {

        fontSize: 13,

        fontWeight: "600"
    }
})

export default PersonalRecipeCard
