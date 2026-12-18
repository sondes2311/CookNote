import React, {
    useEffect
} from "react"
import {
    DialogProvider
} from "@/context/DialogContext"
import {
    View,
    StyleSheet,
    ActivityIndicator,
    Text,
    Button
} from "react-native"

import {
    SafeAreaProvider
} from "react-native-safe-area-context"

import BootSplash from "react-native-bootsplash"

import RootNavigator from "@/navigation/RootNavigator"

import {
    ThemeProvider
} from "@/theme/ThemeContext"

import {
    useHydration
} from "@/hooks/useHydration"

import {
    spacing
} from "@/theme/spacing"

function App() {

    const {
        isHydrated,
        error,
        retry
    } = useHydration()

    // Afficher l'erreur si le chargement échoue

    useEffect(() => {

        if (error) {

            BootSplash.hide({
                fade: true
            })
        }

    }, [error])

    // Erreur pendant la réhydratation

    if (error) {

        return (

            <SafeAreaProvider>

                <View style={styles.startupContainer}>

                    <Text style={styles.startupTitle}>

                        CookNote

                    </Text>

                    <Text style={styles.errorText}>

                        {error}

                    </Text>

                    <Button

                        title="Réessayer"

                        onPress={retry}

                        color="#2D6A4F"
                    />

                </View>

            </SafeAreaProvider>
        )
    }

    // Attendre le chargement des données

    if (!isHydrated) {

        return (

            <SafeAreaProvider>

                <View style={styles.startupContainer}>

                    <ActivityIndicator

                        size="large"

                        color="#2D6A4F"
                    />

                    <Text style={styles.loadingText}>

                        Chargement de vos données...

                    </Text>

                </View>

            </SafeAreaProvider>
        )
    }

    // Application prête

    return (

       <SafeAreaProvider>

    <ThemeProvider>

        <DialogProvider>

            <RootNavigator />

        </DialogProvider>

    </ThemeProvider>

</SafeAreaProvider>
    )
}

const styles = StyleSheet.create({

    startupContainer: {

        flex: 1,

        justifyContent: "center",

        alignItems: "center",

        backgroundColor: "#FFF8EE",

        padding: spacing.xl,

        gap: spacing.lg
    },

    startupTitle: {

        fontSize: 28,

        fontWeight: "700",

        color: "#2D6A4F"
    },

    loadingText: {

        fontSize: 16,

        color: "#2D6A4F",

        textAlign: "center"
    },

    errorText: {

        fontSize: 16,

        color: "#DC2626",

        textAlign: "center"
    }
})

export default App