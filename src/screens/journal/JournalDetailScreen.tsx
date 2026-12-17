
import React from "react"

import { View } from "react-native"

import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    JournalStackParamList
} from "@/types/Navigation"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

import { spacing } from "@/theme/spacing"

type JournalDetailScreenProps = NativeStackScreenProps<
    JournalStackParamList,
    "JournalDetail"
>

function JournalDetailScreen(
    props: JournalDetailScreenProps
) {

    const { route, navigation } = props

    const { entryId } = route.params

    return (
        <AppLayout
            title="Détail de la préparation"
            subtitle="Votre expérience culinaire"
            scrollable
        >

            <View style={{ gap: spacing.lg }}>

                <Text>
                    Identifiant de l'entrée : {entryId}
                </Text>

                <Button
                    title="Retour"
                    variant="secondary"
                    onPress={() => navigation.goBack()}
                />

            </View>

        </AppLayout>
    )
}

export default JournalDetailScreen
