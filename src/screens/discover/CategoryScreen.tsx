
import React from "react"

import { View } from "react-native"

import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    DiscoverStackParamList
} from "@/types/Navigation"

import type { Category } from "@/types/Recipe"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

import { spacing } from "@/theme/spacing"

type CategoryScreenProps = NativeStackScreenProps<
    DiscoverStackParamList,
    "Category"
>

const categoryLabels: Record<Category, string> = {

    entree: "Entrées",

    plat: "Plats principaux",

    dessert: "Desserts",

    "petit-dejeuner": "Petits-déjeuners",

    collation: "Collations"
}

function CategoryScreen(props: CategoryScreenProps) {

    const { route, navigation } = props

    const { category } = route.params

    return (
        <AppLayout
            title={categoryLabels[category]}
            subtitle="Recettes de la catégorie"
            scrollable
        >

            <View style={{ gap: spacing.lg }}>

                <Text>
                    Catégorie sélectionnée : {category}
                </Text>

                <Button
                    title="Tester le détail d'une recette"
                    onPress={() =>
                        navigation.navigate("RecipeDetail", {
                            recipeId: "r-001"
                        })
                    }
                />

                <Button
                    title="Retour"
                    variant="secondary"
                    onPress={() => navigation.goBack()}
                />

            </View>

        </AppLayout>
    )
}

export default CategoryScreen
