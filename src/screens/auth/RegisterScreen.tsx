
import React, { useState } from "react"

import {
    View,
    Text,
    TextInput,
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

type RegisterScreenProps = NativeStackScreenProps<
    AuthStackParamList,
    "Register"
>

function RegisterScreen(props: RegisterScreenProps) {

    const { navigation } = props

    const { colors } = useTheme()

    const [name, setName] = useState("")

    const [email, setEmail] = useState("")

    const [password, setPassword] = useState("")

    const [confirmPassword, setConfirmPassword] =
        useState("")

    const register = useAuthStore(
        state => state.register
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

    const inputStyle = [

        styles.input,

        {
            color: colors.text,

            backgroundColor: colors.surface,

            borderColor: colors.border
        }
    ]

    async function handleRegister() {

        await register({
            name,
            email,
            password,
            confirmPassword
        })
    }

    return (
        <AppLayout
            title="Créer un compte"
            subtitle="Bienvenue dans CookNote"
            scrollable
        >

            <View style={styles.container}>

                <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="Nom complet"
                    placeholderTextColor={colors.textSecondary}
                    style={inputStyle}
                />

                <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Adresse email"
                    placeholderTextColor={colors.textSecondary}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    style={inputStyle}
                />

                <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Mot de passe"
                    placeholderTextColor={colors.textSecondary}
                    secureTextEntry
                    autoCapitalize="none"
                    style={inputStyle}
                />

                <TextInput
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    placeholder="Confirmer le mot de passe"
                    placeholderTextColor={colors.textSecondary}
                    secureTextEntry
                    autoCapitalize="none"
                    style={inputStyle}
                />

                {error && (
                    <Text style={{ color: colors.error }}>
                        {error}
                    </Text>
                )}

                <Button
                    title="S'inscrire"
                    loading={status === "loading"}
                    disabled={status === "loading"}
                    onPress={handleRegister}
                />

                <Button
                    title="Déjà un compte ? Se connecter"
                    variant="secondary"
                    disabled={status === "loading"}
                    onPress={() => {

                        clearError()

                        navigation.goBack()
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

export default RegisterScreen
