
import React, { useState } from "react"

import {
    View,
    TextInput,
    Text,
    StyleSheet
} from "react-native"

import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    AuthStackParamList
} from "@/types/Navigation"

import { useAuthStore } from "@/store/useAuthStore"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import Button from "@/components/atomic-design/atoms/Button"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

type LoginScreenProps = NativeStackScreenProps<
    AuthStackParamList,
    "Login"
>

function LoginScreen(props: LoginScreenProps) {

    const { navigation } = props

    const { colors } = useTheme()

    const [email, setEmail] = useState("")

    const [password, setPassword] = useState("")

    const login = useAuthStore(
        state => state.login
    )

    const status = useAuthStore(
        state => state.status
    )

    const error = useAuthStore(
        state => state.error
    )

    const clearError = useAuthStore(
        state => state.clearError
    )

    async function handleLogin() {

        await login({
            email,
            password
        })
    }

    return (
        <AppLayout
            title="CookNote"
            subtitle="Connectez-vous à votre compte"
            scrollable
        >

            <View style={styles.container}>

                <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Adresse email"
                    placeholderTextColor={colors.textSecondary}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    style={[
                        styles.input,
                        {
                            color: colors.text,
                            backgroundColor: colors.surface,
                            borderColor: colors.border
                        }
                    ]}
                />

                <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Mot de passe"
                    placeholderTextColor={colors.textSecondary}
                    secureTextEntry
                    autoCapitalize="none"
                    style={[
                        styles.input,
                        {
                            color: colors.text,
                            backgroundColor: colors.surface,
                            borderColor: colors.border
                        }
                    ]}
                />

                {error && (
                    <Text style={{ color: colors.error }}>
                        {error}
                    </Text>
                )}

                <Button
                    title="Se connecter"
                    loading={status === "loading"}
                    disabled={status === "loading"}
                    onPress={handleLogin}
                />

                <Button
                    title="Créer un compte"
                    variant="secondary"
                    disabled={status === "loading"}
                    onPress={() => {

                        clearError()

                        navigation.navigate("Register")
                    }}
                />

            </View>

        </AppLayout>
    )
}

const styles = StyleSheet.create({

    container: {
        gap: spacing.lg
    },

    input: {
        borderWidth: 1,
        borderRadius: 12,
        padding: spacing.lg,
        fontSize: 16
    }
})

export default LoginScreen
