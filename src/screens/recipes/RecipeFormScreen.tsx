
import React from "react"

import { View } from "react-native"

import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    MyRecipesStackParamList
} from "@/types/Navigation"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

import { spacing } from "@/theme/spacing"

type RecipeFormScreenProps = NativeStackScreenProps<
    MyRecipesStackParamList,
    "RecipeForm"
>

function RecipeFormScreen(props: RecipeFormScreenProps) {

    const { route, navigation } = props

    const recipeId = route.params?.recipeId

    const isEditing = recipeId !== undefined

    return (
        <AppLayout
            title={
                isEditing
                    ? "Modifier la recette"
                    : "Nouvelle recette"
            }
            subtitle="Formulaire de recette"
            scrollable
        >

            <View style={{ gap: spacing.lg }}>

                <Text>
                    {isEditing
                        ? `Modification : ${recipeId}`
                        : "Création d'une recette personnelle."
                    }
                </Text>

                <Button
                    title="Tester la navigation vers le détail"
                    onPress={() =>
                        navigation.replace("RecipeDetail", {
                            recipeId: recipeId ?? "r-001"
                        })
                    }
                />

                <Button
                    title="Annuler"
                    variant="secondary"
                    onPress={() => navigation.goBack()}
                />

            </View>

        </AppLayout>
    )
}

export default RecipeFormScreen
