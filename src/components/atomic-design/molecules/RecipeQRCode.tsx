import React, {
    useState
} from "react"

import {
    View,
    Modal,
    StyleSheet
} from "react-native"

import QRCode from "react-native-qrcode-svg"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

type RecipeQRCodeProps = {

    recipeId: string

    recipeTitle: string
}

function RecipeQRCode({
    recipeId,
    recipeTitle
}: RecipeQRCodeProps) {

    const { colors } = useTheme()

    const [visible, setVisible] =
        useState(false)

    const qrValue =
        `cooknote://recipe/${recipeId}`

    function handleClose() {

        setVisible(false)
    }

    return (

        <>

            <Button

                title="Partager par QR Code"

                variant="secondary"

                onPress={() => setVisible(true)}
            />

            <Modal

                visible={visible}

                transparent

                animationType="fade"

                onRequestClose={handleClose}
            >

                <View style={styles.overlay}>

                    <View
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

                        <Text
                            variant="title"
                            style={styles.centeredText}
                        >
                            Partager la recette
                        </Text>

                        <Text
                            variant="subtitle"
                            style={styles.centeredText}
                        >
                            {recipeTitle}
                        </Text>

                        <View style={styles.qrContainer}>

                            <QRCode

                                value={qrValue}

                                size={180}

                                color="#000000"

                                backgroundColor="#FFFFFF"

                                quietZone={16}
                            />

                        </View>

                        <Text
                            muted
                            style={styles.centeredText}
                        >
                            Scannez ce QR Code avec CookNote
                            pour retrouver cette recette.
                        </Text>

                        <Button

                            title="Fermer"

                            variant="secondary"

                            onPress={handleClose}
                        />

                    </View>

                </View>

            </Modal>

        </>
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

        maxWidth: 360,

        padding: spacing.xl,

        borderRadius: 24,

        borderWidth: 1,

        gap: spacing.lg
    },

    qrContainer: {

        alignSelf: "center",

        backgroundColor: "#FFFFFF",

        borderRadius: 16,

        overflow: "hidden"
    },

    centeredText: {

        textAlign: "center"
    }
})

export default RecipeQRCode