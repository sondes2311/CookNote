
import React from "react"

import {
    View,
    Alert,
    StyleSheet
} from "react-native"

import type {
    AddToShoppingButtonProps
} from "@/types/AddToShoppingButton"

import {
    useShoppingStore
} from "@/store/useShoppingStore"

import {
    useAuthStore
} from "@/store/useAuthStore"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

function AddToShoppingButton(
    props: AddToShoppingButtonProps
) {

    const {
        recipe,
        servings
    } = props

    const { colors } = useTheme()

    const userId = useAuthStore(
        state => state.session?.id
    )

    const addRecipeIngredients = useShoppingStore(
        state => state.addRecipeIngredients
    )

    const canAdd =

        Boolean(userId) &&

        recipe.ingredients.length > 0 &&

        Number.isInteger(servings) &&

        servings >= 1 &&

        servings <= 8

    function handleAddToShopping() {

        if (!canAdd) {

            return
        }

        try {

            addRecipeIngredients(
                recipe,
                servings
            )

            Alert.alert(

                "Ajout réussi",

                `${recipe.ingredients.length} ingrédient(s) pour ${servings} personne(s) ont été ajoutés à votre liste de courses.`,

                [
                    {
                        text: "OK"
                    }
                ]
            )

        } catch (error: unknown) {

            Alert.alert(

                "Erreur",

                error instanceof Error

                    ? error.message

                    : "Impossible d'ajouter les ingrédients."
            )
        }
    }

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

            <Text
                style={[
                    styles.title,
                    {
                        color: colors.text
                    }
                ]}
            >
                🛒 Liste de courses
            </Text>

            <Text
                style={[
                    styles.description,
                    {
                        color: colors.textSecondary
                    }
                ]}
            >
                Ajoutez les ingrédients nécessaires
                pour préparer cette recette.
            </Text>

            <View
                style={[
                    styles.summary,
                    {
                        backgroundColor:
                            colors.background
                    }
                ]}
            >

                <Text
                    style={[
                        styles.summaryText,
                        {
                            color: colors.primary
                        }
                    ]}
                >
                    {recipe.ingredients.length}
                    {" ingrédient(s)"}
                </Text>

                <Text
                    style={[
                        styles.summaryText,
                        {
                            color: colors.primary
                        }
                    ]}
                >
                    {servings}
                    {servings === 1
                        ? " personne"
                        : " personnes"}
                </Text>

            </View>

            <Button

                title="Ajouter à la liste de courses"

                disabled={!canAdd}

                onPress={handleAddToShopping}
            />

        </View>
    )
}

const styles = StyleSheet.create({

    container: {

        borderWidth: 1,

        borderRadius: 16,

        padding: spacing.lg,

        gap: spacing.md
    },

    title: {

        fontSize: 19,

        fontWeight: "700"
    },

    description: {

        fontSize: 14,

        lineHeight: 22
    },

    summary: {

        flexDirection: "row",

        justifyContent: "space-between",

        alignItems: "center",

        flexWrap: "wrap",

        borderRadius: 12,

        padding: spacing.md,

        gap: spacing.sm
    },

    summaryText: {

        fontSize: 14,

        fontWeight: "600"
    }
})

export default AddToShoppingButton
