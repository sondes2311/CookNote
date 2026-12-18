import React from "react"

import {
    View,
    Image,
    StyleSheet,
    Alert
} from "react-native"

import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    JournalStackParamList
} from "@/types/Navigation"

import {
    useAuthStore
} from "@/store/useAuthStore"

import {
    useJournalStore
} from "@/store/useJournalStore"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

type JournalDetailScreenProps = NativeStackScreenProps<
    JournalStackParamList,
    "JournalDetail"
>

function JournalDetailScreen(
    props: JournalDetailScreenProps
) {

    const {
        navigation,
        route
    } = props

    const { entryId } = route.params

    const { colors } = useTheme()

    const userId = useAuthStore(
        state => state.session?.id
    )

    const entry = useJournalStore(
        state => userId

            ? state.entries[userId]?.find(
                item => item.id === entryId
            )

            : undefined
    )

    const deleteEntry = useJournalStore(
        state => state.deleteEntry
    )

    function handleEdit() {

        navigation.navigate(

            "JournalForm",

            {
                entryId
            }
        )
    }

    function handleDelete() {

        Alert.alert(

            "Supprimer la réalisation",

            "Voulez-vous vraiment supprimer cette réalisation ?",

            [

                {
                    text: "Annuler",

                    style: "cancel"
                },

                {
                    text: "Supprimer",

                    style: "destructive",

                    onPress: () => {

                        const deleted =
                            deleteEntry(entryId)

                        if (deleted) {

                            navigation.goBack()

                        } else {

                            Alert.alert(
                                "Erreur",
                                "Réalisation introuvable."
                            )
                        }
                    }
                }
            ]
        )
    }

    return (

        <AppLayout

            title="Ma réalisation"

            subtitle="Carnet culinaire"

            scrollable

            padded
        >

            {entry ? (

                <View style={styles.container}>

                    <View
                        style={[
                            styles.imageContainer,
                            {
                                backgroundColor:
                                    colors.surface
                            }
                        ]}
                    >

                        <Text style={styles.emoji}>

                            🍽️

                        </Text>

                        {entry.photoUri.trim() !== "" && (

                            <Image

                                source={{
                                    uri: entry.photoUri
                                }}

                                style={styles.image}

                                resizeMode="cover"
                            />

                        )}

                    </View>

                    <Text
                        style={[
                            styles.title,
                            {
                                color: colors.text
                            }
                        ]}
                    >

                        {entry.recipeTitle}

                    </Text>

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

                        <Text variant="subtitle">

                            Date de réalisation

                        </Text>

                        <Text>

                            📅 {new Date(
                                entry.date
                            ).toLocaleDateString("fr-FR")}

                        </Text>

                    </View>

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

                        <Text variant="subtitle">

                            Ma note

                        </Text>

                        <Text style={styles.stars}>

                            {"★".repeat(entry.rating)}

                            {"☆".repeat(5 - entry.rating)}

                        </Text>

                        <Text muted>

                            {entry.rating} sur 5

                        </Text>

                    </View>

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

                        <Text variant="subtitle">

                            Mon commentaire

                        </Text>

                        <Text>

                            {entry.comment.trim() ||
                                "Aucun commentaire."}

                        </Text>

                    </View>

                    <Button

                        title="Modifier"

                        onPress={handleEdit}
                    />

                    <Button

                        title="Supprimer"

                        variant="danger"

                        onPress={handleDelete}
                    />

                    <Button

                        title="Retour"

                        variant="secondary"

                        onPress={() =>
                            navigation.goBack()
                        }
                    />

                </View>

            ) : (

                <View style={styles.empty}>

                    <Text variant="subtitle">

                        Réalisation introuvable

                    </Text>

                    <Button

                        title="Retour au carnet"

                        onPress={() =>
                            navigation.goBack()
                        }
                    />

                </View>

            )}

        </AppLayout>
    )
}

const styles = StyleSheet.create({

    container: {

        gap: spacing.lg,

        paddingBottom: spacing.xxl
    },

    imageContainer: {

        height: 240,

        borderRadius: 20,

        overflow: "hidden",

        alignItems: "center",

        justifyContent: "center"
    },

    image: {

    ...StyleSheet.absoluteFill,

        width: "100%",

        height: "100%"
    },

    emoji: {

        fontSize: 70,

        lineHeight: 90
    },

    title: {

        fontSize: 27,

        lineHeight: 34,

        fontWeight: "700"
    },

    card: {

        padding: spacing.lg,

        gap: spacing.md,

        borderWidth: 1,

        borderRadius: 16
    },

    stars: {

        fontSize: 30,

        color: "#F59E0B"
    },

    empty: {

        minHeight: 300,

        justifyContent: "center",

        alignItems: "center",

        gap: spacing.lg
    }
})

export default JournalDetailScreen