
import React from "react"

import { View } from "react-native"

import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    DiscoverStackParamList,
    MyRecipesStackParamList
} from "@/types/Navigation"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

import { spacing } from "@/theme/spacing"

type RecipeDetailScreenProps =
    | NativeStackScreenProps<
        DiscoverStackParamList,
        "RecipeDetail"
    >
    | NativeStackScreenProps<
        MyRecipesStackParamList,
        "RecipeDetail"
    >

function RecipeDetailScreen(
    props: RecipeDetailScreenProps
) {

    const { route, navigation } = props

    const { recipeId } = route.params

    return (
        <AppLayout
            title="Détail de la recette"
            subtitle="Découvrez les ingrédients et étapes"
            scrollable
        >

            <View style={{ gap: spacing.lg }}>

                <Text>
                    Identifiant de la recette : {recipeId}
                </Text>

                <Button
                    title="Retour"
                    variant="secondary"
                    onPress={() => navigation.goBack()}
                />

            </View>

        </AppLayout>
    )
}

export default RecipeDetailScreen
