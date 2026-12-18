import React from "react"

import {
    View,
    FlatList,
    StyleSheet
} from "react-native"

import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    JournalStackParamList
} from "@/types/Navigation"

import type {
    JournalEntry
} from "@/types/JournalEntry"

import {
    useAuthStore
} from "@/store/useAuthStore"

import {
    useJournalStore,
    calculateAverageRating
} from "@/store/useJournalStore"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import JournalEntryCard from "@/components/atomic-design/molecules/JournalEntryCard"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

type JournalScreenProps = NativeStackScreenProps<
    JournalStackParamList,
    "Journal"
>

const EMPTY_ENTRIES: JournalEntry[] = []

function JournalScreen(
    props: JournalScreenProps
) {

    const { navigation } = props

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

    function handleEntryPress(
        entryId: string
    ) {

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

                            <View style={styles.statistics}>

                                <View
                                    style={[
                                        styles.statCard,
                                        {
                                            backgroundColor:
                                                colors.surface,

                                            borderColor:
                                                colors.border
                                        }
                                    ]}
                                >

                                    <Text style={styles.statIcon}>

                                        🍳

                                    </Text>

                                    <Text
                                        style={[
                                            styles.statValue,
                                            {
                                                color: colors.primary
                                            }
                                        ]}
                                    >

                                        {cookedCount}

                                    </Text>

                                    <Text muted>

                                        Recettes cuisinées

                                    </Text>

                                </View>

                                <View
                                    style={[
                                        styles.statCard,
                                        {
                                            backgroundColor:
                                                colors.surface,

                                            borderColor:
                                                colors.border
                                        }
                                    ]}
                                >

                                    <Text style={styles.statIcon}>

                                        ⭐

                                    </Text>

                                    <Text
                                        style={[
                                            styles.statValue,
                                            {
                                                color: colors.primary
                                            }
                                        ]}
                                    >

                                        {averageRating.toFixed(1)}/5

                                    </Text>

                                    <Text muted>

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
                                style={{
                                    color:
                                        colors.textSecondary,

                                    textAlign: "center"
                                }}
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

        gap: spacing.md
    },

    statCard: {

        flex: 1,

        alignItems: "center",

        justifyContent: "center",

        borderWidth: 1,

        borderRadius: 16,

        padding: spacing.md,

        gap: spacing.sm
    },

    statIcon: {

        fontSize: 28,

        lineHeight: 36
    },

    statValue: {

        fontSize: 25,

        fontWeight: "700"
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