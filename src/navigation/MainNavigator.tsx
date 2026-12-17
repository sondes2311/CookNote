
import React from "react"

import { Text } from "react-native"

import {
    createBottomTabNavigator
} from "@react-navigation/bottom-tabs"

import type {
    MainTabParamList
} from "@/types/Navigation"

import { useTheme } from "@/theme/ThemeContext"

import { useAuthStore } from "@/store/useAuthStore"

import { useShoppingStore } from "@/store/useShoppingStore"

import DiscoverNavigator from "@/navigation/DiscoverNavigator"

import MyRecipesNavigator from "@/navigation/MyRecipesNavigator"

import JournalNavigator from "@/navigation/JournalNavigator"

import ShoppingScreen from "@/screens/shopping/ShoppingScreen"

const Tab =
    createBottomTabNavigator<MainTabParamList>()

const tabIcons: Record<
    keyof MainTabParamList,
    string
> = {

    DiscoverTab: "⌂",

    MyRecipesTab: "♡",

    ShoppingTab: "🛒",

    JournalTab: "▤"
}

function MainNavigator() {

    const { colors } = useTheme()

    const userId = useAuthStore(
        state => state.session?.id
    )

    const shoppingItems = useShoppingStore(
        state => userId
            ? state.items[userId]
            : undefined
    )

    const shoppingCount =
        shoppingItems?.filter(
            item => !item.checked
        ).length ?? 0

    return (
        <Tab.Navigator
            initialRouteName="DiscoverTab"

            screenOptions={({ route }) => ({

                headerShown: false,

                tabBarActiveTintColor:
                    colors.primary,

                tabBarInactiveTintColor:
                    colors.textSecondary,

                tabBarStyle: {

                    backgroundColor:
                        colors.surface,

                    borderTopColor:
                        colors.border
                },

                tabBarLabelStyle: {

                    fontSize: 11,

                    fontWeight: "600"
                },

                tabBarIcon: ({ color, size }) => (

                    <Text
                        style={{
                            color,
                            fontSize: size
                        }}
                    >
                        {tabIcons[route.name]}
                    </Text>
                )
            })}
        >

            <Tab.Screen
                name="DiscoverTab"
                component={DiscoverNavigator}
                options={{
                    title: "Découvrir"
                }}
            />

            <Tab.Screen
                name="MyRecipesTab"
                component={MyRecipesNavigator}
                options={{
                    title: "Mes recettes"
                }}
            />

            <Tab.Screen
                name="ShoppingTab"
                component={ShoppingScreen}
                options={{
                    title: "Courses",

                    tabBarBadge:
                        shoppingCount > 0
                            ? shoppingCount
                            : undefined
                }}
            />

            <Tab.Screen
                name="JournalTab"
                component={JournalNavigator}
                options={{
                    title: "Carnet"
                }}
            />

        </Tab.Navigator>
    )
}

export default MainNavigator
