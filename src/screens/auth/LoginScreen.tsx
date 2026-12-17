
import React, { useState } from "react"

import {
    View,
    Text,
    TextInput,
    Pressable,
    StyleSheet
} from "react-native"

import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    AuthStackParamList
} from "@/types/Navigation"

import type {
    LoginInput
} from "@/types/User"

import type {
    ValidationErrors
} from "@/utils/validators"

import {
    validateLogin
} from "@/utils/validators"

import { useAuthStore } from "@/store/useAuthStore"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import Button from "@/components/atomic-design/atoms/Button"

import AuthTemplate from "@/components/atomic-design/templates/AuthTemplate"

type LoginScreenProps = NativeStackScreenProps<
    AuthStackParamList,
    "Login"
>

const initialForm: LoginInput = {

    email: "",

    password: ""
}

function LoginScreen(props: LoginScreenProps) {

    const { navigation } = props

    const { colors } = useTheme()

    const [form, setForm] =
        useState<LoginInput>(initialForm)

    const [errors, setErrors] =
        useState<ValidationErrors<LoginInput>>({})

    const [showPassword, setShowPassword] =
        useState(false)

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

    const isLoading = status === "loading"

    // Modifier un champ

    function updateField(
        field: keyof LoginInput,
        value: string
    ) {

        setForm(previous => ({

            ...previous,

            [field]: value
        }))

        setErrors(previous => {

            const next = { ...previous }

            delete next[field]

            return next
        })

        clearError()
    }

    // Connexion

    async function handleLogin() {

        if (isLoading) {
            return
        }

        const validationErrors =
            validateLogin(form)

        setErrors(validationErrors)

        if (
            Object.keys(validationErrors).length > 0
        ) {
            return
        }

        await login(form)
    }

    // Navigation vers inscription

    function handleRegister() {

        if (isLoading) {
            return
        }

        clearError()

        navigation.navigate("Register")
    }

    // Style dynamique des champs

    function getInputStyle(
        field: keyof LoginInput
    ) {

        return [

            styles.inputContainer,

            {
                backgroundColor: colors.surface,

                borderColor: errors[field]
                    ? colors.error
                    : colors.border
            }
        ]
    }

    return (
        <AuthTemplate

            title="Bon retour !"

            subtitle="Connectez-vous pour retrouver vos recettes et vos inspirations culinaires."

            footer={

                <View style={styles.footerRow}>

                    <Text
                        style={{
                            color: colors.textSecondary
                        }}
                    >
                        Pas encore de compte ?
                    </Text>

                    <Pressable
                        onPress={handleRegister}
                        disabled={isLoading}
                        accessibilityRole="button"
                    >

                        <Text
                            style={[
                                styles.link,
                                {
                                    color: colors.primary
                                }
                            ]}
                        >
                            S'inscrire
                        </Text>

                    </Pressable>

                </View>
            }
        >

            {/* Adresse email */}

            <View style={styles.field}>

                <Text
                    style={[
                        styles.label,
                        {
                            color: colors.text
                        }
                    ]}
                >
                    Adresse email
                </Text>

                <View style={getInputStyle("email")}>

                    <TextInput

                        value={form.email}

                        onChangeText={value =>
                            updateField("email", value)
                        }

                        placeholder="exemple@email.com"

                        placeholderTextColor={
                            colors.textSecondary
                        }

                        keyboardType="email-address"

                        autoCapitalize="none"

                        autoCorrect={false}

                        autoComplete="email"

                        accessibilityLabel="Adresse email"

                        editable={!isLoading}

                        style={[
                            styles.input,
                            {
                                color: colors.text
                            }
                        ]}
                    />

                </View>

                {errors.email && (

                    <Text
                        style={[
                            styles.error,
                            {
                                color: colors.error
                            }
                        ]}
                    >
                        {errors.email}
                    </Text>

                )}

            </View>

            {/* Mot de passe */}

            <View style={styles.field}>

                <Text
                    style={[
                        styles.label,
                        {
                            color: colors.text
                        }
                    ]}
                >
                    Mot de passe
                </Text>

                <View style={getInputStyle("password")}>

                    <TextInput

                        value={form.password}

                        onChangeText={value =>
                            updateField(
                                "password",
                                value
                            )
                        }

                        placeholder="Votre mot de passe"

                        placeholderTextColor={
                            colors.textSecondary
                        }

                        secureTextEntry={!showPassword}

                        autoCapitalize="none"

                        autoCorrect={false}

                        autoComplete="current-password"

                        accessibilityLabel="Mot de passe"

                        editable={!isLoading}

                        style={[
                            styles.input,
                            {
                                color: colors.text
                            }
                        ]}
                    />

                    <Pressable

                        onPress={() =>
                            setShowPassword(
                                previous => !previous
                            )
                        }

                        style={styles.visibilityButton}

                        accessibilityRole="button"

                        accessibilityLabel={
                            showPassword
                                ? "Masquer le mot de passe"
                                : "Afficher le mot de passe"
                        }
                    >

                        <Text
                            style={[
                                styles.visibilityText,
                                {
                                    color: colors.primary
                                }
                            ]}
                        >
                            {showPassword
                                ? "Masquer"
                                : "Afficher"}
                        </Text>

                    </Pressable>

                </View>

                {errors.password && (

                    <Text
                        style={[
                            styles.error,
                            {
                                color: colors.error
                            }
                        ]}
                    >
                        {errors.password}
                    </Text>

                )}

            </View>

            {/* Erreur de connexion */}

            {error && (

                <View
                    style={[
                        styles.errorContainer,
                        {
                            borderColor: colors.error
                        }
                    ]}
                >

                    <Text
                        accessibilityLiveRegion="polite"

                        style={{
                            color: colors.error,
                            fontSize: 14
                        }}
                    >
                        {error}
                    </Text>

                </View>

            )}

            {/* Bouton connexion */}

            <Button

                title="Se connecter"

                loading={isLoading}

                disabled={isLoading}

                onPress={handleLogin}
            />

        </AuthTemplate>
    )
}

const styles = StyleSheet.create({

    field: {

        gap: spacing.sm
    },

    label: {

        fontSize: 14,

        fontWeight: "600"
    },

    inputContainer: {

        flexDirection: "row",

        alignItems: "center",

        borderWidth: 1,

        borderRadius: 12,

        minHeight: 54,

        paddingHorizontal: spacing.md
    },

    input: {

        flex: 1,

        fontSize: 15,

        paddingVertical: spacing.md
    },

    visibilityButton: {

        padding: spacing.sm
    },

    visibilityText: {

        fontSize: 12,

        fontWeight: "600"
    },

    error: {

        fontSize: 12
    },

    errorContainer: {

        borderWidth: 1,

        borderRadius: 10,

        padding: spacing.md
    },

    footerRow: {

        flexDirection: "row",

        alignItems: "center",

        flexWrap: "wrap",

        gap: spacing.sm
    },

    link: {

        fontSize: 14,

        fontWeight: "700"
    }
})

export default LoginScreen
