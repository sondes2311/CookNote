
import React from "react"

import { View } from "react-native"

import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    DiscoverStackParamList
} from "@/types/Navigation"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

import { useAuthStore } from "@/store/useAuthStore"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

type DiscoverScreenProps = NativeStackScreenProps<
    DiscoverStackParamList,
    "Discover"
>

function DiscoverScreen(props: DiscoverScreenProps) {

    const { navigation } = props

    const session = useAuthStore(
        state => state.session
    )

    const logout = useAuthStore(
        state => state.logout
    )

    const { isDark, toggleTheme } = useTheme()

    return (
        <AppLayout
            title="Découvrir"
            subtitle={`Bonjour ${session?.name ?? ""}`}
            scrollable
        >

            <View style={{ gap: spacing.lg }}>

                <Text>
                    Découvrez de nouvelles recettes.
                </Text>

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
                    title={
                        isDark
                            ? "Thème clair"
                            : "Thème sombre"
                    }
                    variant="secondary"
                    onPress={toggleTheme}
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

export default DiscoverScreen
