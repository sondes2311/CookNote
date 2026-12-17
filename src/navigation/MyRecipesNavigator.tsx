
import React from "react"

import {
    createNativeStackNavigator
} from "@react-navigation/native-stack"

import type {
    MyRecipesStackParamList
} from "@/types/Navigation"

import MyRecipesScreen from "@/screens/recipes/MyRecipesScreen"

import RecipeFormScreen from "@/screens/recipes/RecipeFormScreen"

import RecipeDetailScreen from "@/screens/recipes/RecipeDetailScreen"

const Stack =
    createNativeStackNavigator<MyRecipesStackParamList>()

function MyRecipesNavigator() {

    return (
        <Stack.Navigator
            initialRouteName="MyRecipes"
            screenOptions={{
                headerShown: false
            }}
        >

            <Stack.Screen
                name="MyRecipes"
                component={MyRecipesScreen}
            />

            <Stack.Screen
                name="RecipeForm"
                component={RecipeFormScreen}
            />

            <Stack.Screen
                name="RecipeDetail"
                component={RecipeDetailScreen}
            />

        </Stack.Navigator>
    )
}

export default MyRecipesNavigator
