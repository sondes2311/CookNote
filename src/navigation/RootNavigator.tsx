
import React from "react"

import {
    NavigationContainer,
    DefaultTheme,
    DarkTheme
} from "@react-navigation/native"

import {
    createNativeStackNavigator
} from "@react-navigation/native-stack"

import type {
    RootStackParamList
} from "@/types/Navigation"

import { useTheme } from "@/theme/ThemeContext"

import { useAuthStore } from "@/store/useAuthStore"

import AuthNavigator from "@/navigation/AuthNavigator"

import MainNavigator from "@/navigation/MainNavigator"

const Stack =
    createNativeStackNavigator<RootStackParamList>()

function RootNavigator() {

    const { colors, isDark } = useTheme()

    const session = useAuthStore(
        state => state.session
    )

    const baseTheme = isDark
        ? DarkTheme
        : DefaultTheme

    const navigationTheme = {

        ...baseTheme,

        colors: {

            ...baseTheme.colors,

            primary: colors.primary,

            background: colors.background,

            card: colors.surface,

            text: colors.text,

            border: colors.border,

            notification: colors.error
        }
    }

    return (
        <NavigationContainer theme={navigationTheme}>

            <Stack.Navigator
                screenOptions={{
                    headerShown: false
                }}
            >

                {session ? (

                    <Stack.Screen

                        name="Main"

                        navigationKey={session.id}

                        component={MainNavigator}
                    />

                ) : (

                    <Stack.Screen

                        name="Auth"

                        component={AuthNavigator}
                    />

                )}

            </Stack.Navigator>

        </NavigationContainer>
    )
}

export default RootNavigator
