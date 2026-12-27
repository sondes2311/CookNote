import React, { useState } from "react"

import {
    View,
    Image,
    Pressable,
    ActivityIndicator,
    StyleSheet
} from "react-native"

import Svg, { Path, Rect, Circle } from "react-native-svg"

import { useDialog } from "@/context/DialogContext"

import type { PhotoPickerProps } from "@/types/PhotoPicker"

import { selectAndSavePhoto } from "@/utils/photoStorage"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import PhotoCamera from "@/components/atomic-design/organisms/PhotoCamera"

function PhotoPicker(props: PhotoPickerProps) {

    const { showError } = useDialog()

    const {
        title = "Photo de la réalisation",
        photoUri,
        onChange
    } = props

    const { colors } = useTheme()

    const [loading, setLoading] = useState(false)

    const [cameraOpen, setCameraOpen] = useState(false)

    async function handleSelect() {

        if (loading || cameraOpen) {
            return
        }

        setLoading(true)

        try {

            const uri = await selectAndSavePhoto()

            if (uri) {
                onChange(uri)
            }

        } catch (error: unknown) {

            showError(
                "Erreur photo",
                error instanceof Error
                    ? error.message
                    : "Impossible de récupérer la photo."
            )

        } finally {

            setLoading(false)
        }
    }

    function handleCapture(uri: string) {

        onChange(uri)

        setCameraOpen(false)
    }

    return (

        <View style={styles.container}>

            <Text
                style={[
                    styles.title,
                    { color: colors.text }
                ]}
            >
                {title}
            </Text>

            <View style={styles.photoRow}>

                {/* Aperçu */}

                <View
                    style={[
                        styles.preview,
                        {
                            backgroundColor: colors.surface,
                            borderColor: colors.border
                        }
                    ]}
                >

                    {photoUri ? (

                        <Image
                            source={{ uri: photoUri }}
                            style={styles.image}
                            resizeMode="cover"
                            accessibilityLabel="Photo sélectionnée"
                        />

                    ) : (

                        <View style={styles.placeholder}>

                            <Svg
                                width={36}
                                height={36}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke={colors.primary}
                                strokeWidth={1.5}
                            >
                                <Rect
                                    x={3}
                                    y={3}
                                    width={18}
                                    height={18}
                                    rx={3}
                                />
                                <Circle cx={8.5} cy={8.5} r={1.5} />
                                <Path d="m21 15-5-5L5 21" />
                            </Svg>

                            <Text
                                style={[
                                    styles.placeholderText,
                                    { color: colors.textSecondary }
                                ]}
                            >
                                Ajouter une photo
                            </Text>

                        </View>

                    )}

                </View>

                {/* Actions photo */}

                <View style={styles.photoActions}>

                    <Pressable

                        onPress={() => setCameraOpen(true)}

                        disabled={loading || cameraOpen}

                        accessibilityRole="button"

                        accessibilityLabel="Prendre une photo"

                        style={({ pressed }) => [
                            styles.photoButton,
                            {
                                borderColor: colors.border,
                                backgroundColor: colors.surface
                            },
                            pressed && styles.pressed,
                            (loading || cameraOpen) && styles.disabled
                        ]}
                    >

                        <Svg
                            width={27}
                            height={27}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke={colors.primary}
                            strokeWidth={1.8}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <Path d="M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v12H2V8a1 1 0 0 1 1-1z" />
                            <Circle cx={12} cy={13} r={4} />
                        </Svg>

                        <Text
                            style={[
                                styles.buttonText,
                                { color: colors.primary }
                            ]}
                        >
                            Caméra
                        </Text>

                    </Pressable>

                    <Pressable

                        onPress={handleSelect}

                        disabled={loading || cameraOpen}

                        accessibilityRole="button"

                        accessibilityLabel="Choisir une photo dans la galerie"

                        style={({ pressed }) => [
                            styles.photoButton,
                            {
                                backgroundColor: colors.surface,
                                borderColor: colors.border
                            },
                            pressed && styles.pressed,
                            (loading || cameraOpen) && styles.disabled
                        ]}
                    >

                        {loading ? (

                            <ActivityIndicator color={colors.primary} />

                        ) : (

                            <Svg
                                width={27}
                                height={27}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke={colors.primary}
                                strokeWidth={1.8}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <Rect
                                    x={3}
                                    y={3}
                                    width={18}
                                    height={18}
                                    rx={3}
                                />
                                <Circle cx={8.5} cy={8.5} r={1.5} />
                                <Path d="m21 15-5-5L5 21" />
                            </Svg>

                        )}

                        <Text
                            style={[
                                styles.buttonText,
                                { color: colors.primary }
                            ]}
                        >
                            Galerie
                        </Text>

                    </Pressable>

                </View>

            </View>

            {cameraOpen && (

                <PhotoCamera
                    onCapture={handleCapture}
                    onClose={() => setCameraOpen(false)}
                />

            )}

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        gap: spacing.sm
    },

    title: {
        fontSize: 16,
        fontWeight: "700"
    },

    photoRow: {
        flexDirection: "row",
        gap: spacing.md
    },

    preview: {
        flex: 1,
        minWidth: 0,
        height: 156,
        borderRadius: 16,
        borderWidth: 1,
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center"
    },

    image: {
        width: "100%",
        height: "100%"
    },

    placeholder: {
        alignItems: "center",
        gap: spacing.sm,
        padding: spacing.sm
    },

    placeholderText: {
        fontSize: 12,
        textAlign: "center"
    },

    photoActions: {
        width: 112,
        gap: spacing.sm
    },

    photoButton: {
        flex: 1,
        borderWidth: 1,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.xs
    },

    buttonText: {
        fontSize: 13,
        fontWeight: "600"
    },

    pressed: {
        opacity: 0.75
    },

    disabled: {
        opacity: 0.5
    }
})

export default PhotoPicker