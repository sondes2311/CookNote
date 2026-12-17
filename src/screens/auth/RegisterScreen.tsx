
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
    RegisterInput
} from "@/types/User"

import type {
    ValidationErrors
} from "@/utils/validators"

import {
    validateRegister
} from "@/utils/validators"

import { useAuthStore } from "@/store/useAuthStore"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import Button from "@/components/atomic-design/atoms/Button"

import AuthTemplate from "@/components/atomic-design/templates/AuthTemplate"

type RegisterScreenProps = NativeStackScreenProps<
    AuthStackParamList,
    "Register"
>

const initialForm: RegisterInput = {

    name: "",

    email: "",

    password: "",

    confirmPassword: ""
}

function RegisterScreen(props: RegisterScreenProps) {

    const { navigation } = props

    const { colors } = useTheme()

    const [form, setForm] =
        useState<RegisterInput>(initialForm)

    const [errors, setErrors] =
        useState<ValidationErrors<RegisterInput>>({})

    const [showPassword, setShowPassword] =
        useState(false)

    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false)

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

    const isLoading = status === "loading"

    // Modifier un champ

    function updateField(
        field: keyof RegisterInput,
        value: string
    ) {

        setForm(previous => ({

            ...previous,

            [field]: value
        }))

        setErrors(previous => {

            const next = { ...previous }

            delete next[field]

            if (field === "password") {

                delete next.confirmPassword
            }

            return next
        })

        clearError()
    }

    // Valider et créer le compte

    async function handleRegister() {

        if (isLoading) {
            return
        }

        const validationErrors =
            validateRegister(form)

        setErrors(validationErrors)

        if (
            Object.keys(validationErrors).length > 0
        ) {
            return
        }

        await register(form)
    }

    // Retour à la connexion

    function handleLogin() {

        if (isLoading) {
            return
        }

        clearError()

        navigation.goBack()
    }

    // Style des champs

    function getInputStyle(
        field: keyof RegisterInput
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
            title="Créer un compte"
            subtitle="Commencez votre aventure culinaire et retrouvez toutes vos recettes préférées."
            onBackPress={
                isLoading
                    ? undefined
                    : handleLogin
            }
            footer={

                <View style={styles.footerRow}>

                    <Text
                        style={{
                            color: colors.textSecondary
                        }}
                    >
                        Déjà un compte ?
                    </Text>

                    <Pressable
                        onPress={handleLogin}
                        disabled={isLoading}
                    >

                        <Text
                            style={[
                                styles.link,
                                {
                                    color: colors.primary
                                }
                            ]}
                        >
                            Se connecter
                        </Text>

                    </Pressable>

                </View>
            }
        >

            {/* Nom complet */}

            <View style={styles.field}>

                <Text
                    style={[
                        styles.label,
                        { color: colors.text }
                    ]}
                >
                    Nom complet
                </Text>

                <View style={getInputStyle("name")}>

                    <TextInput
                        value={form.name}
                        onChangeText={value =>
                            updateField("name", value)
                        }
                        placeholder="Votre nom"
                        placeholderTextColor={
                            colors.textSecondary
                        }
                        autoCapitalize="words"
                        editable={!isLoading}
                        style={[
                            styles.input,
                            { color: colors.text }
                        ]}
                    />

                </View>

                {errors.name && (

                    <Text
                        style={[
                            styles.error,
                            { color: colors.error }
                        ]}
                    >
                        {errors.name}
                    </Text>

                )}

            </View>

            {/* Adresse email */}

            <View style={styles.field}>

                <Text
                    style={[
                        styles.label,
                        { color: colors.text }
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
                        editable={!isLoading}
                        style={[
                            styles.input,
                            { color: colors.text }
                        ]}
                    />

                </View>

                {errors.email && (

                    <Text
                        style={[
                            styles.error,
                            { color: colors.error }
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
                        { color: colors.text }
                    ]}
                >
                    Mot de passe
                </Text>

                <View style={getInputStyle("password")}>

                    <TextInput
                        value={form.password}
                        onChangeText={value =>
                            updateField("password", value)
                        }
                        placeholder="Votre mot de passe"
                        placeholderTextColor={
                            colors.textSecondary
                        }
                        secureTextEntry={!showPassword}
                        autoCapitalize="none"
                        autoCorrect={false}
                        editable={!isLoading}
                        style={[
                            styles.input,
                            { color: colors.text }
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

                <Text
                    style={[
                        styles.hint,
                        {
                            color: errors.password
                                ? colors.error
                                : colors.textSecondary
                        }
                    ]}
                >
                    {errors.password ??
                        "Au moins 8 caractères"}
                </Text>

            </View>

            {/* Confirmation */}

            <View style={styles.field}>

                <Text
                    style={[
                        styles.label,
                        { color: colors.text }
                    ]}
                >
                    Confirmer le mot de passe
                </Text>

                <View
                    style={getInputStyle(
                        "confirmPassword"
                    )}
                >

                    <TextInput
                        value={form.confirmPassword}
                        onChangeText={value =>
                            updateField(
                                "confirmPassword",
                                value
                            )
                        }
                        placeholder="Confirmez votre mot de passe"
                        placeholderTextColor={
                            colors.textSecondary
                        }
                        secureTextEntry={
                            !showConfirmPassword
                        }
                        autoCapitalize="none"
                        autoCorrect={false}
                        editable={!isLoading}
                        style={[
                            styles.input,
                            { color: colors.text }
                        ]}
                    />

                    <Pressable
                        onPress={() =>
                            setShowConfirmPassword(
                                previous => !previous
                            )
                        }
                        style={styles.visibilityButton}
                        accessibilityRole="button"
                        accessibilityLabel={
                            showConfirmPassword
                                ? "Masquer la confirmation"
                                : "Afficher la confirmation"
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
                            {showConfirmPassword
                                ? "Masquer"
                                : "Afficher"}
                        </Text>

                    </Pressable>

                </View>

                {errors.confirmPassword && (

                    <Text
                        style={[
                            styles.error,
                            { color: colors.error }
                        ]}
                    >
                        {errors.confirmPassword}
                    </Text>

                )}

            </View>

            {/* Erreur du store Zustand */}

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
                        style={{
                            color: colors.error,
                            fontSize: 14
                        }}
                    >
                        {error}
                    </Text>

                </View>

            )}

            {/* Bouton inscription */}

            <Button
                title="Créer mon compte"
                loading={isLoading}
                disabled={isLoading}
                onPress={handleRegister}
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

    hint: {
        fontSize: 12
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

export default RegisterScreen
