
import React from "react"

import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    StatusBar,
    Pressable,
    KeyboardAvoidingView,
    Platform
} from "react-native"

import {
    SafeAreaView
} from "react-native-safe-area-context"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import type {
    AuthTemplateProps
} from "@/types/AuthTemplate"

function AuthTemplate(props: AuthTemplateProps) {

    const {
        title,
        subtitle,
        children,
        footer,
        onBackPress
    } = props

    const { colors, isDark } = useTheme()

    return (
        <SafeAreaView
            style={[
                styles.safeArea,
                {
                    backgroundColor: colors.background
                }
            ]}
        >

            <StatusBar
                barStyle={
                    isDark
                        ? "light-content"
                        : "dark-content"
                }
            />

            <KeyboardAvoidingView
                style={styles.keyboardContainer}
                behavior={
                    Platform.OS === "ios"
                        ? "padding"
                        : undefined
                }
            >

                <ScrollView
                    contentContainerStyle={
                        styles.content
                    }
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >

                    {onBackPress && (

                        <Pressable
                            style={styles.backButton}
                            onPress={onBackPress}
                            accessibilityRole="button"
                            accessibilityLabel="Retour"
                        >

                            <Text
                                style={[
                                    styles.backText,
                                    {
                                        color: colors.primary
                                    }
                                ]}
                            >
                                ← Retour
                            </Text>

                        </Pressable>

                    )}

                    <View style={styles.brand}>

                        <View
                            style={[
                                styles.logo,
                                {
                                    backgroundColor:
                                        colors.surface
                                }
                            ]}
                        >

                            <Text style={styles.logoIcon}>
                                🍳
                            </Text>

                        </View>

                        <Text
                            style={[
                                styles.brandName,
                                {
                                    color: colors.primary
                                }
                            ]}
                        >
                            CookNote
                        </Text>

                        <Text
                            style={[
                                styles.tagline,
                                {
                                    color: colors.textSecondary
                                }
                            ]}
                        >
                            Votre compagnon culinaire
                        </Text>

                    </View>

                    <View style={styles.heading}>

                        <Text
                            style={[
                                styles.title,
                                {
                                    color: colors.text
                                }
                            ]}
                        >
                            {title}
                        </Text>

                        <Text
                            style={[
                                styles.subtitle,
                                {
                                    color: colors.textSecondary
                                }
                            ]}
                        >
                            {subtitle}
                        </Text>

                    </View>

                    <View style={styles.form}>

                        {children}

                    </View>

                    {footer && (

                        <View style={styles.footer}>

                            {footer}

                        </View>

                    )}

                </ScrollView>

            </KeyboardAvoidingView>

        </SafeAreaView>
    )
}

const styles = StyleSheet.create({

    safeArea: {
        flex: 1
    },

    keyboardContainer: {
        flex: 1
    },

    content: {
        flexGrow: 1,
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.lg,
        gap: spacing.xl
    },

    backButton: {
        alignSelf: "flex-start",
        paddingVertical: spacing.sm
    },

    backText: {
        fontSize: 15,
        fontWeight: "600"
    },

    brand: {
        alignItems: "center",
        gap: spacing.sm,
        paddingVertical: spacing.md
    },

    logo: {
        width: 76,
        height: 76,
        borderRadius: 24,
        alignItems: "center",
        justifyContent: "center"
    },

    logoIcon: {
        fontSize: 36
    },

    brandName: {
        fontSize: 30,
        fontWeight: "700"
    },

    tagline: {
        fontSize: 13
    },

    heading: {
        gap: spacing.sm
    },

    title: {
        fontSize: 27,
        fontWeight: "700"
    },

    subtitle: {
        fontSize: 14,
        lineHeight: 21
    },

    form: {
        gap: spacing.lg
    },

    footer: {
        alignItems: "center",
        paddingVertical: spacing.md
    }
})

export default AuthTemplate
