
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

type JournalFormScreenProps = NativeStackScreenProps<
    JournalStackParamList,
    "JournalForm"
>

function JournalFormScreen(
    props: JournalFormScreenProps
) {

    const { route, navigation } = props

    const recipeId = route.params?.recipeId

    return (
        <AppLayout
            title="Nouvelle préparation"
            subtitle="Ajouter une entrée au carnet"
            scrollable
        >

            <View style={{ gap: spacing.lg }}>

                <Text>
                    {recipeId
                        ? `Recette sélectionnée : ${recipeId}`
                        : "Sélectionnez une recette."
                    }
                </Text>

                <Button
                    title="Tester la navigation vers le détail"
                    onPress={() =>
                        navigation.replace("JournalDetail", {
                            entryId: "entry-test"
                        })
                    }
                />

                <Button
                    title="Annuler"
                    variant="secondary"
                    onPress={() => navigation.goBack()}
                />

            </View>

        </AppLayout>
    )
}

export default JournalFormScreen
