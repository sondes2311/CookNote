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

function PhotoPicker(
    props: PhotoPickerProps
) {

    const {
        photoUri,
        onChange
    } = props

    const { colors } = useTheme()

    const [loading, setLoading] =
        useState(false)

    async function handleSelect() {

        if (loading) {
            return
        }

        setLoading(true)

        try {

            const uri =
                await selectAndSavePhoto()

            if (uri) {

                onChange(uri)
            }

        } catch (error: unknown) {

            Alert.alert(

                "Erreur photo",

                error instanceof Error

                    ? error.message

                    : "Impossible de charger la photo."
            )

        } finally {

            setLoading(false)
        }
    }

    return (

        <View style={styles.container}>

            <Text variant="subtitle">

                Photo de la réalisation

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

                title={
                    photoUri

                        ? "Changer la photo"

                        : "Choisir une photo"
                }

                variant="secondary"

                loading={loading}

                onPress={() =>
                    void handleSelect()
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