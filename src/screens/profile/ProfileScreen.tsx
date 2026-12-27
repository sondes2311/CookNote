import React from "react"
import { useShallow } from "zustand/react/shallow"
import {
    View,
    StyleSheet
    
} from "react-native"
import {
    useDialog
} from "@/context/DialogContext"
import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    RootStackParamList
} from "@/types/Navigation"

import { useAuthStore } from "@/store/useAuthStore"

import { useRecipesStore } from "@/store/useRecipesStore"

import { useFavoritesStore } from "@/store/useFavoritesStore"

import {
    useJournalStore,
    calculateAverageRating
} from "@/store/useJournalStore"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import ProfileHeader from "@/components/atomic-design/organisms/ProfileHeader"

import ProfileStatistics from "@/components/atomic-design/organisms/ProfileStatistics"

import SettingsRow from "@/components/atomic-design/molecules/SettingsRow"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

type ProfileScreenProps = NativeStackScreenProps<
    RootStackParamList,
    "Profile"
>

function ProfileScreen(props: ProfileScreenProps) {
const { showDialog } = useDialog()
    const { navigation } = props

    const {
        colors,
        isDark,
        toggleTheme
    } = useTheme()

  const { session, logout } = useAuthStore(

    useShallow(state => ({

        session: state.session,

        logout: state.logout

    }))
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

 const {
    simulateErrors,
    setSimulateErrors
} = useRecipesStore(

    useShallow(state => ({

        simulateErrors: state.simulateErrors,

        setSimulateErrors: state.setSimulateErrors

    }))
)

 const averageRating = useJournalStore(
    state => userId

        ? calculateAverageRating(
            state.entries[userId] ?? []
        )

        : 0
)
   function handleLogout() {

    showDialog(

        "Déconnexion",

        "Voulez-vous vous déconnecter de votre compte CookNote ?",

        [

            {
                text: "Se déconnecter",

                style: "destructive",

                onPress: () => {

                    logout()
                }
            },

            {
                text: "Annuler",

                style: "cancel"
            }
        ],

        "danger"
    )
}

    return (

        <AppLayout

            title="Mon profil"

            showBack

            onBackPress={() => navigation.goBack()}

            scrollable
        >

            <View style={styles.container}>

                <ProfileHeader

                    name={session?.name ?? ""}

                    email={session?.email ?? ""}
                />

                <ProfileStatistics

                    recipesCount={
                        personalRecipes?.length ?? 0
                    }

                    favoritesCount={
                        favorites?.length ?? 0
                    }

                    cookedCount={
                        entries?.length ?? 0
                    }

                    averageRating={averageRating}
                />

                <View style={styles.section}>

                    <Text
                        style={[
                            styles.sectionTitle,
                            { color: colors.textSecondary }
                        ]}
                    >
                        Préférences
                    </Text>

                    <View
                        style={[
                            styles.settingsCard,
                            {
                                backgroundColor:
                                    colors.surface,

                                borderColor:
                                    colors.border
                            }
                        ]}
                    >

                        <SettingsRow

                            icon="☾"

                            title="Thème sombre"

                            description="Personnaliser l'apparence"

                            value={isDark}

                            onValueChange={() =>
                                toggleTheme()
                            }
                        />

                    </View>

                </View>

                <View style={styles.section}>

                    <Text
                        style={[
                            styles.sectionTitle,
                            { color: colors.textSecondary }
                        ]}
                    >
                        Paramètres de développement
                    </Text>

                    <View
                        style={[
                            styles.settingsCard,
                            {
                                backgroundColor:
                                    colors.surface,

                                borderColor:
                                    colors.border
                            }
                        ]}
                    >

                        <SettingsRow

                            icon="!"

                            title="Simulation des erreurs"

                            description="Tester les états d'erreur"

                            value={simulateErrors}

                            onValueChange={
                                setSimulateErrors
                            }
                        />

                    </View>

                </View>

                <Button

                    title="Se déconnecter"

                    variant="danger"

                    onPress={handleLogout}
                />

            </View>

        </AppLayout>
    )
}

const styles = StyleSheet.create({

    container: {
        gap: spacing.lg,
        paddingBottom: spacing.xl
    },

    section: {
        gap: spacing.sm
    },

    sectionTitle: {
        fontSize: 12,
        fontWeight: "600",
        textTransform: "uppercase",
        letterSpacing: 0.6,
        paddingHorizontal: spacing.xs
    },

    settingsCard: {
        borderRadius: 16,
        borderWidth: StyleSheet.hairlineWidth,
        overflow: "hidden"
    }
})

export default ProfileScreen