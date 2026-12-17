
import React from "react"

import { View } from "react-native"

import type {
    CompositeScreenProps
} from "@react-navigation/native"

import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    BottomTabScreenProps
} from "@react-navigation/bottom-tabs"

import type {
    DiscoverStackParamList,
    MainTabParamList,
    RootStackParamList
} from "@/types/Navigation"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

import { useAuthStore } from "@/store/useAuthStore"

import { spacing } from "@/theme/spacing"

type DiscoverScreenProps = CompositeScreenProps<

    NativeStackScreenProps<
        DiscoverStackParamList,
        "Discover"
    >,

    CompositeScreenProps<

        BottomTabScreenProps<
            MainTabParamList,
            "DiscoverTab"
        >,

        NativeStackScreenProps<
            RootStackParamList,
            "Main"
        >
    >
>

function DiscoverScreen(props: DiscoverScreenProps) {

    const { navigation } = props

    const session = useAuthStore(
        state => state.session
    )

    return (
        <AppLayout
            title="Découvrir"
            subtitle={`Bonjour ${session?.name ?? ""}`}
            scrollable

            onProfilePress={() =>
                navigation.navigate("Profile")
            }
        >

            <View style={{ gap: spacing.lg }}>

                <Text>
                    Découvrez de nouvelles recettes.
                </Text>

                <Button
                    title="Scanner un QR Code"
                    onPress={() =>
                        navigation.navigate("QRScanner")
                    }
                />

                <Button
                    title="Voir les plats principaux"
                    onPress={() =>
                        navigation.navigate("Category", {
                            category: "plat"
                        })
                    }
                />

                <Button
                    title="Voir les desserts"
                    onPress={() =>
                        navigation.navigate("Category", {
                            category: "dessert"
                        })
                    }
                />

                <Button
                    title="Voir une recette"
                    onPress={() =>
                        navigation.navigate("RecipeDetail", {
                            recipeId: "r-001"
                        })
                    }
                />

                <Button
                    title="Mon profil"
                    variant="secondary"
                    onPress={() =>
                        navigation.navigate("Profile")
                    }
                />

            </View>

        </AppLayout>
    )
}

export default DiscoverScreen
