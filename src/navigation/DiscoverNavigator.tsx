
import React from "react"

import {
    createNativeStackNavigator
} from "@react-navigation/native-stack"

import type {
    DiscoverStackParamList
} from "@/types/Navigation"

import DiscoverScreen from "@/screens/discover/DiscoverScreen"

import CategoryScreen from "@/screens/discover/CategoryScreen"

import RecipeDetailScreen from "@/screens/recipes/RecipeDetailScreen"

const Stack =
    createNativeStackNavigator<DiscoverStackParamList>()

function DiscoverNavigator() {

    return (
        <Stack.Navigator
            initialRouteName="Discover"
            screenOptions={{
                headerShown: false
            }}
        >

            <Stack.Screen
                name="Discover"
                component={DiscoverScreen}
            />

            <Stack.Screen
                name="Category"
                component={CategoryScreen}
            />

            <Stack.Screen
                name="RecipeDetail"
                component={RecipeDetailScreen}
            />

        </Stack.Navigator>
    )
}

export default DiscoverNavigator
