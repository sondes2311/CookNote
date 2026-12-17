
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

type JournalScreenProps = NativeStackScreenProps<
    JournalStackParamList,
    "Journal"
>

function JournalScreen(props: JournalScreenProps) {

    const { navigation } = props

    return (
        <AppLayout
            title="Mon carnet"
            subtitle="Vos expériences culinaires"
            scrollable
        >

            <View style={{ gap: spacing.lg }}>

                <Text>
                    Retrouvez les recettes que vous avez cuisinées.
                </Text>

                <Button
                    title="Nouvelle entrée"
                    onPress={() =>
                        navigation.navigate("JournalForm")
                    }
                />

                <Button
                    title="Voir une entrée"
                    variant="secondary"
                    onPress={() =>
                        navigation.navigate("JournalDetail", {
                            entryId: "entry-test"
                        })
                    }
                />

            </View>

        </AppLayout>
    )
}

export default JournalScreen
