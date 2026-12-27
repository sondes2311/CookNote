import React from "react"
import { useNavigation } from "@react-navigation/native"

import type {
    NavigationProp
} from "@react-navigation/native"

import type {
    RootStackParamList
} from "@/types/Navigation"
import {
    View,
    FlatList,
    StyleSheet
} from "react-native"

import Svg, { Path } from "react-native-svg"

import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    JournalStackParamList
} from "@/types/Navigation"

import type {
    JournalEntry
} from "@/types/JournalEntry"

import { useAuthStore } from "@/store/useAuthStore"

import {
    useJournalStore,
    calculateAverageRating
} from "@/store/useJournalStore"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import JournalEntryCard from "@/components/atomic-design/molecules/JournalEntryCard"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

type JournalScreenProps = NativeStackScreenProps<
    JournalStackParamList,
    "Journal"
>

const EMPTY_ENTRIES: JournalEntry[] = []

function JournalScreen(props: JournalScreenProps) {

    const { navigation } = props
const profileNavigation =
    useNavigation<NavigationProp<RootStackParamList>>()
    const { colors } = useTheme()

    const userId = useAuthStore(
        state => state.session?.id
    )

    const entries = useJournalStore(
        state => userId
            ? state.entries[userId] ?? EMPTY_ENTRIES
            : EMPTY_ENTRIES
    )

    const cookedCount = entries.length

    const averageRating =
        calculateAverageRating(entries)

    function handleAdd() {

        navigation.navigate("JournalForm")
    }

    function handleEntryPress(entryId: string) {

        navigation.navigate(
            "JournalDetail",
            { entryId }
        )
    }

    return (

  <AppLayout

    title="Mon carnet"

    subtitle="Mes souvenirs culinaires"

    scrollable={false}

    padded={false}

    onProfilePress={() =>
        profileNavigation.navigate("Profile")
    }
>

            <View style={styles.container}>

                <FlatList

                    data={entries}

                    keyExtractor={entry => entry.id}

                    contentContainerStyle={
                        styles.listContent
                    }

                    ListHeaderComponent={

                        <View style={styles.header}>

                            {/* Statistiques */}

                            <View
                                style={[
                                    styles.statistics,
                                    {
                                        backgroundColor:
                                            colors.primary + "12"
                                    }
                                ]}
                            >

                                {/* Plats réalisés */}

                                <View style={styles.statCard}>

                                    <Svg
                                        width={26}
                                        height={26}
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke={colors.primary}
                                        strokeWidth={1.8}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <Path d="M6 13.87A4 4 0 0 1 8.5 6.2a4 4 0 0 1 7 0A4 4 0 0 1 18 13.87V20H6Z" />

                                        <Path d="M6 17h12" />
                                    </Svg>

                                    <Text
                                        style={[
                                            styles.statValue,
                                            { color: colors.primary }
                                        ]}
                                    >
                                        {cookedCount}
                                    </Text>

                                    <Text
                                        style={[
                                            styles.statLabel,
                                            {
                                                color: colors.textSecondary
                                            }
                                        ]}
                                    >
                                        Plats réalisés
                                    </Text>

                                </View>

                                {/* Note moyenne */}

                                <View style={styles.statCard}>

                                    <Svg
                                        width={26}
                                        height={26}
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke={colors.primary}
                                        strokeWidth={1.8}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >

                                        <Path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z" />

                                    </Svg>

                                    <Text
                                        style={[
                                            styles.statValue,
                                            { color: colors.primary }
                                        ]}
                                    >
                                        {averageRating
                                            .toFixed(1)
                                            .replace(".", ",")}
                                    </Text>

                                    <Text
                                        style={[
                                            styles.statLabel,
                                            {
                                                color: colors.textSecondary
                                            }
                                        ]}
                                    >
                                        Note moyenne
                                    </Text>

                                </View>

                            </View>

                            <Button

                                title="+ Ajouter une réalisation"

                                onPress={handleAdd}
                            />

                            <Text variant="subtitle">

                                Mes réalisations

                            </Text>

                        </View>
                    }

                    renderItem={({ item }) => (

                        <JournalEntryCard

                            entry={item}

                            onPress={handleEntryPress}
                        />

                    )}

                    ListEmptyComponent={

                        <View style={styles.empty}>

                            <Text style={styles.emptyIcon}>

                                📖

                            </Text>

                            <Text variant="subtitle">

                                Votre carnet est vide

                            </Text>

                            <Text
                                style={[
                                    styles.centeredText,
                                    {
                                        color: colors.textSecondary
                                    }
                                ]}
                            >
                                Ajoutez votre première
                                réalisation culinaire.
                            </Text>

                        </View>
                    }
                />

            </View>

        </AppLayout>
    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1
    },

    centeredText: {
        textAlign: "center"
    },

    listContent: {
        flexGrow: 1,
        padding: spacing.lg,
        paddingBottom: spacing.xxl
    },

    header: {
        gap: spacing.lg,
        marginBottom: spacing.lg
    },

    statistics: {
        flexDirection: "row",
        borderRadius: 18,
        paddingVertical: spacing.lg,
        paddingHorizontal: spacing.md
    },

    statCard: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.sm
    },

    statValue: {
        fontSize: 28,
        fontWeight: "700"
    },

    statLabel: {
        fontSize: 13,
        fontWeight: "400",
        textAlign: "center"
    },

    empty: {
        minHeight: 300,
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.lg
    },

    emptyIcon: {
        fontSize: 64,
        lineHeight: 80
    }
})

export default JournalScreen