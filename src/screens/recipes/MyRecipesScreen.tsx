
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

type MyRecipesScreenProps = NativeStackScreenProps<
    MyRecipesStackParamList,
    "MyRecipes"
>

function MyRecipesScreen(props: MyRecipesScreenProps) {

    const { navigation } = props

    return (
        <AppLayout
            title="Mes recettes"
            subtitle="Vos favoris et recettes personnelles"
            scrollable
        >

            <View style={{ gap: spacing.lg }}>

                <Text>
                    Retrouvez vos recettes préférées.
                </Text>

                <Button
                    title="Nouvelle recette"
                    onPress={() =>
                        navigation.navigate("RecipeForm")
                    }
                />

                <Button
                    title="Voir une recette"
                    variant="secondary"
                    onPress={() =>
                        navigation.navigate("RecipeDetail", {
                            recipeId: "r-001"
                        })
                    }
                />

            </View>

        </AppLayout>
    )
}

export default MyRecipesScreen
