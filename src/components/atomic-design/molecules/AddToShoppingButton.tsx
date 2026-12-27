
import React from "react"
import { useDialog } from "@/context/DialogContext"
import {
    View,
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
const { showSuccess, showError } = useDialog()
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
showSuccess(

    "Ajout réussi",

    `${recipe.ingredients.length} ingrédient(s) pour ${servings} personne(s) ont été ajoutés à votre liste de courses.`,

    [
        {
            text: "OK"
        }
    ]
)

        } catch (error: unknown) {
showError(

    "Erreur",

    error instanceof Error

        ? error.message

        : "Impossible d'ajouter les ingrédients."
)
        }
    }

    return (
        <View style={styles.container}>

            {/* En-tête fond vert teinté */}

            <View
                style={[
                    styles.header,
                    { backgroundColor: colors.primary + "15" }
                ]}
            >
                <View
                    style={[
                        styles.iconBox,
                        { backgroundColor: colors.primary + "25" }
                    ]}
                >
                    <Text style={styles.icon}>🛒</Text>
                </View>

                <View style={styles.headerText}>
                    <Text
                        style={[
                            styles.title,
                            { color: colors.text }
                        ]}
                    >
                        Liste de courses
                    </Text>

                    <Text
                        style={[
                            styles.subtitle,
                            { color: colors.textSecondary }
                        ]}
                    >
                        {recipe.ingredients.length} ingrédient(s) · {servings} {servings === 1 ? "personne" : "personnes"}
                    </Text>
                </View>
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
        gap: spacing.sm
    },

    header: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        borderRadius: 14,
        padding: spacing.md
    },

    iconBox: {
        width: 42,
        height: 42,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },

    icon: {
        fontSize: 20,
        lineHeight: 26
    },

    headerText: {
        flex: 1,
        gap: 2
    },

    title: {
        fontSize: 15,
        fontWeight: "700"
    },

    subtitle: {
        fontSize: 12,
        lineHeight: 16
    }
})

export default AddToShoppingButton
