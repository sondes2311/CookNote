import React, {
    useEffect,
    useRef,
    useState
} from "react"

import {
    AppState,
    Linking,
    Modal,
    StyleSheet,
    View
} from "react-native"

import { SafeAreaView } from "react-native-safe-area-context"

import { useIsFocused } from "@react-navigation/native"

import {
    Camera,
    useCameraDevice,
    useCameraPermission,
    usePhotoOutput
} from "react-native-vision-camera"

import { saveCapturedPhoto } from "@/utils/photoStorage"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

type PhotoCameraProps = {

    onCapture: (uri: string) => void

    onClose: () => void
}

function PhotoCamera({
    onCapture,
    onClose
}: PhotoCameraProps) {

    const { colors } = useTheme()

    const { hasPermission, canRequestPermission, requestPermission } =
        useCameraPermission()

    // Même sélection explicite que dans le scanner QR.

    const backDevice = useCameraDevice("back")

    const frontDevice = useCameraDevice("front")

    const device = backDevice ?? frontDevice

    const photoOutput = usePhotoOutput({

        containerFormat: "jpeg",

        quality: 0.8
    })

    const isFocused = useIsFocused()

    const [appState, setAppState] =
        useState(AppState.currentState)

    const [ready, setReady] = useState(false)

    const [busy, setBusy] = useState(false)

    const [requesting, setRequesting] = useState(false)

    const [error, setError] = useState<string | null>(null)

    const captureLock = useRef(false)

    useEffect(() => {

        const subscription =
            AppState.addEventListener("change", setAppState)

        return () => subscription.remove()

    }, [])

    const isActive =
        isFocused && appState === "active" && hasPermission

    useEffect(() => {

        if (!isActive) {
            setReady(false)
        }

    }, [isActive])

    async function handlePermission() {

        if (!canRequestPermission || requesting) {

            return
        }

        setRequesting(true)
        setError(null)

        try {

            const granted = await requestPermission()

            if (!granted) {
                setError("Autorisation caméra refusée.")
            }

        } catch {

            setError("Impossible de demander l'autorisation.")

        } finally {

            setRequesting(false)
        }
    }

    async function handleSettings() {

        try {

            await Linking.openSettings()

        } catch {

            setError("Impossible d'ouvrir les paramètres.")
        }
    }

    function handleClose() {

        if (!captureLock.current) {

            onClose()
        }
    }

    async function handleCapture() {

        if (!device || !ready || !isActive || captureLock.current) {

            return
        }

        captureLock.current = true
        setBusy(true)
        setError(null)

        let savedUri: string | null = null

        try {

            // API VisionCamera v5, comme dans le cours.

            const { filePath } =
                await photoOutput.capturePhotoToFile({}, {})

            savedUri = await saveCapturedPhoto(filePath)

        } catch (exception: unknown) {

            setError(
                exception instanceof Error
                    ? exception.message
                    : "Impossible de prendre la photo."
            )

        } finally {

            captureLock.current = false

            setBusy(false)
        }

        if (savedUri !== null) {

            onCapture(savedUri)
        }
    }

    return (

        <Modal
            visible
            animationType="slide"
            onRequestClose={handleClose}
        >

            <SafeAreaView
                style={[
                    styles.container,
                    { backgroundColor: colors.background }
                ]}
            >

                <Text variant="title">
                    Prendre une photo
                </Text>

                {!hasPermission ? (

                    <View style={styles.permission}>

                        <Text style={styles.centeredText}>

                            Autorisez CookNote à utiliser la caméra pour
                            photographier votre recette.

                        </Text>

                        <Button
                            title="Autoriser la caméra"
                            loading={requesting}
                            disabled={!canRequestPermission}
                            onPress={handlePermission}
                        />

                        {!canRequestPermission && (

                            <Text style={styles.centeredText}>
                                Activez la caméra depuis les paramètres du téléphone.
                            </Text>

                        )}

                        <Button
                            title="Ouvrir les paramètres"
                            variant="secondary"
                            disabled={requesting}
                            onPress={handleSettings}
                        />

                    </View>

                ) : device ? (

                    <View style={styles.preview}>

                        <Camera
                            style={StyleSheet.absoluteFill}
                            device={device}
                            outputs={[photoOutput]}
                            isActive={isActive}
                            onStarted={() => setReady(true)}
                            onStopped={() => setReady(false)}
                            onError={exception => {
                                setReady(false)
                                setError(exception.message)
                            }}
                        />

                    </View>

                ) : (

                    <View style={styles.permission}>

                        <Text style={styles.centeredText}>
                            Aucune caméra disponible pour le moment.
                        </Text>

                    </View>

                )}

                {error !== null && (

                    <Text
                        style={[
                            styles.centeredText,
                            { color: colors.error }
                        ]}
                    >
                        {error}
                    </Text>

                )}

                {hasPermission && device && (

                    <Button
                        title="📷 Capturer"
                        onPress={handleCapture}
                        disabled={!ready || !isActive}
                        loading={busy}
                    />

                )}

                <Button
                    title="Annuler"
                    variant="secondary"
                    disabled={busy}
                    onPress={handleClose}
                />

            </SafeAreaView>

        </Modal>
    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: spacing.lg,
        gap: spacing.md
    },

    preview: {
        flex: 1,
        borderRadius: 16,
        overflow: "hidden",
        backgroundColor: "#000000"
    },

    permission: {
        flex: 1,
        justifyContent: "center",
        gap: spacing.lg
    },

    centeredText: {
        textAlign: "center"
    }
})

export default PhotoCamera
