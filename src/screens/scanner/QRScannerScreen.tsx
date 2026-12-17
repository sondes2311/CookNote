
import React from "react"

import {
    View,
    StyleSheet
} from "react-native"

import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    RootStackParamList
} from "@/types/Navigation"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

type QRScannerScreenProps = NativeStackScreenProps<
    RootStackParamList,
    "QRScanner"
>

function QRScannerScreen(props: QRScannerScreenProps) {

    const { navigation } = props

    const { colors } = useTheme()

    return (
        <AppLayout
            title="Scanner un QR Code"
            subtitle="Retrouvez rapidement une recette"
            scrollable
        >

            <View style={styles.container}>

                <View
                    style={[
                        styles.scannerFrame,
                        {
                            borderColor: colors.primary,
                            backgroundColor: colors.surface
                        }
                    ]}
                >

                    <Text>
                        Zone de scan QR Code
                    </Text>

                </View>

                <Text>
                    Placez le QR Code de la recette
                    dans le cadre.
                </Text>

                <Button
                    title="Fermer le scanner"
                    variant="secondary"
                    onPress={() => navigation.goBack()}
                />

            </View>

        </AppLayout>
    )
}

const styles = StyleSheet.create({

    container: {
        gap: spacing.xl,
        alignItems: "center"
    },

    scannerFrame: {
        width: "85%",
        maxWidth: 280,
        aspectRatio: 1,
        borderWidth: 3,
        borderRadius: 24,
        alignItems: "center",
        justifyContent: "center"
    }
})

export default QRScannerScreen
