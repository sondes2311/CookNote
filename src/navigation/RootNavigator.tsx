
import React from "react"

import {
    View,
    Text,
    StyleSheet
} from "react-native"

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

import { spacing } from "@/theme/spacing"

// Création du navigateur principal

const Stack =
    createNativeStackNavigator<RootStackParamList>()

// Écran public temporaire

function PublicScreen() {

    const { colors } = useTheme()

    return (
        <View
            style={[
                styles.container,
                {
                    backgroundColor: colors.background
                }
            ]}
        >

            <Text
                style={[
                    styles.title,
                    {
                        color: colors.primary
                    }
                ]}
            >
                CookNote
            </Text>

            <Text style={{ color: colors.text }}>
                Espace public
            </Text>

            <Text style={{ color: colors.textSecondary }}>
                Connexion et inscription
            </Text>

        </View>
    )
}

// Écran privé temporaire

function PrivateScreen() {

    const { colors } = useTheme()

    const session = useAuthStore(
        state => state.session
    )

    return (
        <View
            style={[
                styles.container,
                {
                    backgroundColor: colors.background
                }
            ]}
        >

            <Text
                style={[
                    styles.title,
                    {
                        color: colors.primary
                    }
                ]}
            >
                CookNote
            </Text>

            <Text style={{ color: colors.text }}>
                Bonjour {session?.name}
            </Text>

            <Text style={{ color: colors.textSecondary }}>
                Espace privé
            </Text>

        </View>
    )
}

// Navigateur principal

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
                        component={PrivateScreen}
                    />

                ) : (

                    <Stack.Screen
                        name="Auth"
                        component={PublicScreen}
                    />

                )}

            </Stack.Navigator>

        </NavigationContainer>
    )
}

// Styles

const styles = StyleSheet.create({

    container: {

        flex: 1,

        justifyContent: "center",

        alignItems: "center",

        padding: spacing.xl,

        gap: spacing.md
    },

    title: {

        fontSize: 32,

        fontWeight: "700"
    }
})

export default RootNavigator
