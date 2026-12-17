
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

import { useAuthStore } from "@/store/useAuthStore"

import { useRecipesStore } from "@/store/useRecipesStore"

import { useFavoritesStore } from "@/store/useFavoritesStore"

import { useJournalStore } from "@/store/useJournalStore"

import {
    calculateAverageRating
} from "@/store/useJournalStore"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

type ProfileScreenProps = NativeStackScreenProps<
    RootStackParamList,
    "Profile"
>

function ProfileScreen(props: ProfileScreenProps) {

    const { navigation } = props

    const { isDark, toggleTheme } = useTheme()

    const session = useAuthStore(
        state => state.session
    )

    const logout = useAuthStore(
        state => state.logout
    )

    const userId = session?.id

    const personalRecipes = useRecipesStore(
        state => userId
            ? state.personalRecipes[userId]
            : undefined
    )

    const favorites = useFavoritesStore(
        state => userId
            ? state.favorites[userId]
            : undefined
    )

    const entries = useJournalStore(
        state => userId
            ? state.entries[userId]
            : undefined
    )

    const simulateErrors = useRecipesStore(
        state => state.simulateErrors
    )

    const setSimulateErrors = useRecipesStore(
        state => state.setSimulateErrors
    )

    const averageRating =
        calculateAverageRating(entries ?? [])

    return (
        <AppLayout
            title="Mon profil"
            subtitle="Votre espace personnel"
            scrollable
        >

            <View style={styles.container}>

                <Text>
                    Nom : {session?.name}
                </Text>

                <Text>
                    Email : {session?.email}
                </Text>

                <Text>
                    Favoris : {favorites?.length ?? 0}
                </Text>

                <Text>
                    Recettes personnelles :
                    {" "}{personalRecipes?.length ?? 0}
                </Text>

                <Text>
                    Préparations :
                    {" "}{entries?.length ?? 0}
                </Text>

                <Text>
                    Note moyenne :
                    {" "}{averageRating.toFixed(1)}/5
                </Text>

                <Button
                    title={
                        isDark
                            ? "Activer le thème clair"
                            : "Activer le thème sombre"
                    }
                    variant="secondary"
                    onPress={toggleTheme}
                />

                <Button
                    title={
                        simulateErrors
                            ? "Désactiver les erreurs simulées"
                            : "Activer les erreurs simulées"
                    }
                    variant="secondary"
                    onPress={() =>
                        setSimulateErrors(!simulateErrors)
                    }
                />

                <Button
                    title="Retour"
                    variant="secondary"
                    onPress={() => navigation.goBack()}
                />

                <Button
                    title="Se déconnecter"
                    variant="danger"
                    onPress={logout}
                />

            </View>

        </AppLayout>
    )
}

const styles = StyleSheet.create({

    container: {
        gap: spacing.lg
    }
})

export default ProfileScreen
