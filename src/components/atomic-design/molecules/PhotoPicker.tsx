import React, {
    useState
} from "react"

import {
    View,
    Image,
    StyleSheet
} from "react-native"
import { useDialog } from "@/context/DialogContext"
import type {
    PhotoPickerProps
} from "@/types/PhotoPicker"

import {
    selectAndSavePhoto
} from "@/utils/photoStorage"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

import PhotoCamera from "@/components/atomic-design/organisms/PhotoCamera"

function PhotoPicker(
    props: PhotoPickerProps
) {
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

                disabled={loading || cameraOpen}

                onPress={() => setCameraOpen(true)}
            />

            <Button

                title={

                    photoUri

                        ? "Changer la photo"

                        : "Choisir une photo"
                }

                variant="secondary"

                loading={loading}

                disabled={cameraOpen}

                onPress={handleSelect}
            />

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