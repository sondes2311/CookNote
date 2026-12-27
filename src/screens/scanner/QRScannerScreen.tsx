import React, {
    useEffect,
    useRef,
    useState
} from "react"

import {
    View,
    StyleSheet,
    ActivityIndicator,
    AppState,
    Linking
} from "react-native"

import {
    useIsFocused
} from "@react-navigation/native"

import {
    Camera,
    useCameraDevice
} from "react-native-vision-camera"

import {
    useBarcodeScannerOutput
} from "react-native-vision-camera-barcode-scanner"
import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    RootStackParamList
} from "@/types/Navigation"

import {
    requestCameraPermission
} from "@/utils/cameraPermission"

import {
    parseRecipeQRCode
} from "@/utils/parseRecipeQRCode"

import {
    RecipeNotFoundError
} from "@/repositories/RecipeNotFoundError"

import {
    useRecipesStore
} from "@/store/useRecipesStore"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

type QRScannerScreenProps = NativeStackScreenProps<
    RootStackParamList,
    "QRScanner"
>


function QRScannerScreen(
    props: QRScannerScreenProps
) {
    const resolveRecipeById = useRecipesStore(

        state => state.resolveRecipeById

    )
    const { navigation, route } = props

    const setPendingJournalRecipe = useRecipesStore(
        state => state.setPendingJournalRecipe
    )

    const { colors } = useTheme()
    const backDevice = useCameraDevice("back")

    const frontDevice = useCameraDevice("front")

    const device = backDevice ?? frontDevice

    const isFocused = useIsFocused()

    const [appState, setAppState] =
        useState(AppState.currentState)

    const [hasPermission, setHasPermission] =
        useState(false)

    const [permissionDenied, setPermissionDenied] =
        useState(false)

    const [loading, setLoading] =
        useState(false)

    const [error, setError] =
        useState<string | null>(null)

    const scanLocked = useRef(false)

    const activeRef = useRef(false)

    useEffect(() => {

        const subscription =
            AppState.addEventListener(

                "change",

                setAppState
            )

        return () => {

            subscription.remove()
        }

    }, [])

    useEffect(() => {

        activeRef.current = isFocused

        return () => {

            activeRef.current = false
        }

    }, [isFocused])

    async function handlePermission() {

        try {

            const granted =
                await requestCameraPermission()

            setHasPermission(granted)

            setPermissionDenied(!granted)

        } catch {

            setPermissionDenied(true)
        }
    }

    async function handleScan(value: string) {

        if (
            scanLocked.current ||
            !activeRef.current
        ) {

            return
        }

        scanLocked.current = true

        const recipeId =
            parseRecipeQRCode(value)

        if (!recipeId) {

            setError(
                "Ce QR Code n'est pas valide."
            )

            return
        }

        setLoading(true)

        try {

            const recipe =
                await resolveRecipeById(recipeId)

            if (!activeRef.current) {

                return
            }

            if (route.params?.mode === "journal") {

                setPendingJournalRecipe(recipe)

                navigation.goBack()

                return
            }

            navigation.popTo(

                "Main",

                {

                    screen: "DiscoverTab",

                    params: {

                        screen: "RecipeDetail",

                        params: {

                            recipeId: recipe.id
                        }
                    }
                }
            )

        } catch (exception: unknown) {

            if (!activeRef.current) {

                return
            }

            setError(

                exception instanceof RecipeNotFoundError

                    ? "Cette recette n'existe pas."

                    : "Impossible de charger la recette."
            )

        } finally {

            if (activeRef.current) {

                setLoading(false)
            }
        }
    }

    function handleRetry() {

        scanLocked.current = false

        setError(null)

        setLoading(false)
    }

    const scannerOutput = useBarcodeScannerOutput({

        barcodeFormats: ["qr-code"],

        onBarcodeScanned: barcodes => {

            const value = barcodes.find(
                barcode => barcode.rawValue
            )?.rawValue

            if (value) {
                handleScan(value)
            }
        },

        onError: exception => {

            console.error("Erreur scanner :", exception)

            if (
                !scanLocked.current &&
                activeRef.current
            ) {

                scanLocked.current = true

                setError("Erreur du scanner.")
            }
        }
    })

    useEffect(() => {

        if (hasPermission) {

            console.log("CookNote caméra :", {
                back: Boolean(backDevice),
                front: Boolean(frontDevice)
            })
        }

    }, [hasPermission, backDevice, frontDevice])

    return (

        <AppLayout

            title="Scanner un QR Code"

            subtitle="Retrouvez rapidement une recette"

            scrollable={false}

            padded
        >

            <View style={styles.container}>

                {!hasPermission ? (

                    <View style={styles.stateContainer}>

                        <Text style={styles.icon}>

                            📷

                        </Text>

                        <Text variant="subtitle">

                            Autorisation caméra

                        </Text>

                        <Text
                            style={[styles.centeredText, { color:
                                    colors.textSecondary }]}
                        >

                            Autorisez CookNote à utiliser
                            votre caméra pour scanner
                            une recette.

                        </Text>

                        <Button

                            title="Autoriser la caméra"

                            onPress={() =>
                                handlePermission()
                            }
                        />

                        {permissionDenied && (

                            <View style={styles.stateContainer}>

                                <Text
                                    style={{
                                        color: colors.error
                                    }}
                                >

                                    Autorisation refusée.

                                </Text>

                                <Button

                                    title="Ouvrir les paramètres"

                                    variant="secondary"

                                    onPress={() =>
                                        Linking.openSettings()
                                    }
                                />

                            </View>

                        )}

                    </View>

                ) : (

                    <>

                        <View
                            style={[
                                styles.scannerFrame,
                                {
                                    borderColor:
                                        colors.primary
                                }
                            ]}
                        >

                            {device ? (

                                <Camera
                                    style={styles.camera}
                                    device={device}
                                    outputs={[scannerOutput]}
                                    isActive={
                                        isFocused &&
                                        appState === "active" &&
                                        !loading &&
                                        error === null
                                    }
                                />

                            ) : (

                                <View style={styles.noCamera}>

                                    <Text
                                        style={[styles.centeredText, { color: colors.textSecondary }]}
                                    >
                                        Aucune caméra disponible pour le moment.
                                    </Text>

                                </View>

                            )}
                        </View>

                        {loading ? (

                            <View
                                style={
                                    styles.stateContainer
                                }
                            >

                                <ActivityIndicator

                                    size="large"

                                    color={colors.primary}
                                />

                                <Text>

                                    Recherche de la recette...

                                </Text>

                            </View>

                        ) : error ? (

                            <View
                                style={
                                    styles.stateContainer
                                }
                            >

                                <Text
                                    style={[styles.centeredText, { color: colors.error }]}
                                >

                                    {error}

                                </Text>

                                <Button

                                    title="Scanner à nouveau"

                                    onPress={handleRetry}
                                />

                            </View>

                        ) : device ? (

                            <Text
                                style={styles.centeredText}
                            >

                                Placez le QR Code de la recette
                                dans le cadre.

                            </Text>

                        ) : null}

                    </>

                )}

                <Button

                    title="Fermer le scanner"

                    variant="secondary"

                    onPress={() =>
                        navigation.goBack()
                    }
                />

            </View>

        </AppLayout>
    )
}

const styles = StyleSheet.create({
    centeredText: { textAlign: "center" },


    container: {

        flex: 1,

        gap: spacing.lg,

        justifyContent: "center"
    },

    stateContainer: {

        gap: spacing.md,

        alignItems: "center"
    },

    scannerFrame: {

        width: "100%",

        height: 300,

        borderWidth: 3,

        borderRadius: 24,

        overflow: "hidden"
    },

    camera: {

        flex: 1
    },

    noCamera: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: spacing.lg
    },

    icon: {

        fontSize: 65,

        lineHeight: 80
    }
})

export default QRScannerScreen
