
import React from "react"
import BootSplash from "react-native-bootsplash"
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

import ProfileScreen from "@/screens/profile/ProfileScreen"

import QRScannerScreen from "@/screens/scanner/QRScannerScreen"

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
<NavigationContainer

    theme={navigationTheme}

    onReady={() => {

        BootSplash.hide({
            fade: true
        })
    }}
>
            <Stack.Navigator
                screenOptions={{
                    headerShown: false
                }}
            >

                {session ? (

                    <Stack.Group
                        navigationKey={session.id}
                    >

                        <Stack.Screen
                            name="Main"
                            component={MainNavigator}
                        />

                        <Stack.Screen
                            name="Profile"
                            component={ProfileScreen}
                        />

                        <Stack.Screen
                            name="QRScanner"
                            component={QRScannerScreen}
                            options={{
                                presentation: "modal"
                            }}
                        />

                    </Stack.Group>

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
