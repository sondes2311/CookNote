import React, {
    useState
} from "react"

import {
    View,
    Image,
    StyleSheet,
    Alert
} from "react-native"

import type {
    PhotoPickerProps
} from "@/types/PhotoPicker"

import {
    selectAndSavePhoto,
    captureAndSavePhoto
} from "@/utils/photoStorage"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

function PhotoPicker(
    props: PhotoPickerProps
) {

    const {

        title = "Photo de la réalisation",

        photoUri,

        onChange

    } = props

    const { colors } = useTheme()

    const [loading, setLoading] =
        useState<"gallery" | "camera" | null>(
            null
        )

    async function handleSelect(
        source: "gallery" | "camera"
    ) {

        if (loading !== null) {

            return
        }

        setLoading(source)

        try {

            const uri = source === "camera"

                ? await captureAndSavePhoto()

                : await selectAndSavePhoto()

            if (uri) {

                onChange(uri)
            }

        } catch (error: unknown) {

            Alert.alert(

                "Erreur photo",

                error instanceof Error

                    ? error.message

                    : "Impossible de récupérer la photo."
            )

        } finally {

            setLoading(null)
        }
    }

    return (

        <View style={styles.container}>

            <Text variant="subtitle">

                {title}

            </Text>

            <View
                style={[
                    styles.preview,
                    {
                        backgroundColor:
                            colors.surface,

                        borderColor:
                            colors.border
                    }
                ]}
            >

                {photoUri ? (

                    <Image

                        source={{
                            uri: photoUri
                        }}

                        style={styles.image}

                        resizeMode="cover"
                    />

                ) : (

                    <Text style={styles.icon}>

                        📷

                    </Text>

                )}

            </View>

            <Button

                title="📷 Prendre une photo"

                loading={loading === "camera"}

                onPress={() =>
                    void handleSelect("camera")
                }
            />

            <Button

                title={

                    photoUri

                        ? "Changer la photo"

                        : "Choisir une photo"
                }

                variant="secondary"

                loading={loading === "gallery"}

                onPress={() =>
                    void handleSelect("gallery")
                }
            />

        </View>
    )
}

const styles = StyleSheet.create({

    container: {

        gap: spacing.md
    },

    preview: {

        height: 220,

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

    icon: {

        fontSize: 56,

        lineHeight: 70
    }
})

export default PhotoPicker