import React, {
    useState
} from "react"
import Svg, { Path, Rect } from "react-native-svg"
import {
    View,
    Modal,
    Pressable,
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

         <Pressable
    onPress={() => setVisible(true)}
    accessibilityRole="button"
    accessibilityLabel="Partager le QR code"
    style={({ pressed }) => [
        styles.qrShareButton,
        { borderColor: colors.primary },
        pressed && styles.qrPressed
    ]}
>

    <Svg
        width={24}
        height={24}
        viewBox="0 0 24 24"
        fill="none"
        stroke={colors.primary}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <Path d="M3 8V5a2 2 0 0 1 2-2h3" />
        <Path d="M16 3h3a2 2 0 0 1 2 2v3" />
        <Path d="M21 16v3a2 2 0 0 1-2 2h-3" />
        <Path d="M8 21H5a2 2 0 0 1-2-2v-3" />

        <Rect x={7} y={7} width={3} height={3} />
        <Rect x={14} y={7} width={3} height={3} />
        <Rect x={7} y={14} width={3} height={3} />

        <Path d="M14 14h3v3h-3z" />
    </Svg>

    <Text
        style={[
            styles.qrShareText,
            { color: colors.primary }
        ]}
    >
        Partager le QR code
    </Text>

</Pressable>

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

  qrShareButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    minHeight: 52,
    borderWidth: 1,
    borderRadius: 16,
    padding: spacing.md
},

    qrShareIcon: {
        fontSize: 20,
        lineHeight: 26
    },

   qrShareText: {
    fontSize: 15,
    fontWeight: "600"
},
qrPressed: {
    opacity: 0.75
},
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