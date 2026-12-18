import React from "react"

import {
    View,
    Modal,
    ScrollView,
    StyleSheet
} from "react-native"

import type {
    AppDialogProps,
    DialogVariant
} from "@/types/Dialog"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

const icons: Record<DialogVariant, string> = {

    success: "✓",

    error: "×",

    warning: "!",

    info: "i",

    danger: "!"
}

function AppDialog(props: AppDialogProps) {

    const {
        dialog,
        onAction,
        onClose
    } = props

    const { colors, isDark } = useTheme()

    const variant =
        dialog?.variant ?? "info"

    const iconColor =

        variant === "danger" ||
        variant === "error"

            ? colors.error

            : variant === "warning"

                ? (
                    isDark
                        ? "#FBBF24"
                        : "#B45309"
                )

                : colors.primary

    return (

        <Modal

            visible={dialog !== null}

            transparent

            animationType="fade"

            onRequestClose={onClose}
        >

            <View style={styles.overlay}>

                {dialog && (

                    <View
                        accessibilityViewIsModal

                        style={[
                            styles.card,
                            {
                                backgroundColor:
                                    colors.surface,

                                borderColor:
                                    colors.border
                            }
                        ]}
                    >

                        <ScrollView

                            showsVerticalScrollIndicator={false}

                            bounces={false}

                            contentContainerStyle={
                                styles.content
                            }
                        >

                            <View
                                style={[
                                    styles.iconContainer,
                                    {
                                        backgroundColor:
                                            colors.background,

                                        borderColor:
                                            iconColor
                                    }
                                ]}
                            >

                                <Text
                                    style={[
                                        styles.icon,
                                        {
                                            color: iconColor
                                        }
                                    ]}
                                >

                                    {icons[variant]}

                                </Text>

                            </View>

                            <Text
                                style={[
                                    styles.title,
                                    {
                                        color: colors.text
                                    }
                                ]}
                            >

                                {dialog.title}

                            </Text>

                            {dialog.message.length > 0 && (

                                <Text
                                    style={[
                                        styles.message,
                                        {
                                            color:
                                                colors.textSecondary
                                        }
                                    ]}
                                >

                                    {dialog.message}

                                </Text>

                            )}

                            <View style={styles.actions}>

                                {dialog.actions.map(

                                    (action, index) => (

                                        <Button

                                            key={index}

                                            title={action.text}

                                            variant={

                                                action.style ===
                                                "destructive"

                                                    ? "danger"

                                                    : action.style ===
                                                    "cancel"

                                                        ? "secondary"

                                                        : "primary"
                                            }

                                            onPress={() =>
                                                onAction(action)
                                            }
                                        />

                                    )
                                )}

                            </View>

                        </ScrollView>

                    </View>

                )}

            </View>

        </Modal>
    )
}

const styles = StyleSheet.create({

    overlay: {

        flex: 1,

        backgroundColor: "rgba(0,0,0,0.55)",

        justifyContent: "center",

        alignItems: "center",

        padding: spacing.lg
    },

    card: {

        width: "100%",

        maxWidth: 390,

        maxHeight: "85%",

        borderRadius: 28,

        borderWidth: 1,

        overflow: "hidden"
    },

    content: {

        padding: spacing.xl,

        alignItems: "center",

        gap: spacing.md
    },

    iconContainer: {

        width: 70,

        height: 70,

        borderRadius: 35,

        borderWidth: 2,

        alignItems: "center",

        justifyContent: "center"
    },

    icon: {

        fontSize: 35,

        lineHeight: 44,

        fontWeight: "700"
    },

    title: {

        fontSize: 22,

        fontWeight: "700",

        textAlign: "center"
    },

    message: {

        fontSize: 15,

        lineHeight: 23,

        textAlign: "center"
    },

    actions: {

        width: "100%",

        gap: spacing.sm,

        marginTop: spacing.lg
    }
})

export default AppDialog