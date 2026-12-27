import React from "react"

import {
    View,
    Text,
    Image,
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
                    contentContainerStyle={styles.content}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >

                    {/* Bouton retour */}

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

                    {/* Bannière culinaire */}

                    <View style={styles.banner}>

                        <Image
                            source={require(
                                "../../../../assets/images/auth-banner.png"
                            )}
                            style={styles.bannerImage}
                            resizeMode="cover"
                            accessible={false}
                        />

                        {/* Voile sombre */}

                        <View
                            style={styles.overlay}
                            pointerEvents="none"
                        />


                        {/* Titre et sous-titre */}

                        <View style={styles.heading}>

                            <Text
                                style={styles.title}
                                accessibilityRole="header"
                            >
                                {title}
                            </Text>

                            <Text style={styles.subtitle}>
                                {subtitle}
                            </Text>

                        </View>

                    </View>

                    {/* Formulaire */}

                    <View style={styles.form}>

                        {children}

                    </View>

                    {/* Pied de page */}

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

        paddingHorizontal: spacing.lg,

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

    banner: {
    position: "relative",
    width: "100%",
    height: 180,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#2D6A4F",
    justifyContent: "flex-end"
},

   bannerImage: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%"
},

 overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.40)"
},

heading: {
    gap: spacing.xs,
    alignItems: "center"
},

   title: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "700",
    textAlign: "center"
},
subtitle: {
    color: "#F1F5F3",
    fontSize: 13,
    lineHeight: 19,
    textAlign: "center"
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