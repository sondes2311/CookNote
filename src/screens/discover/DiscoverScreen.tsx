
import React from "react"

import {
    View,
    StyleSheet
} from "react-native"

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

import type {
    Category
} from "@/types/Recipe"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import CategoryGrid from "@/components/atomic-design/organisms/CategoryGrid"

import RandomRecipe from "@/components/atomic-design/organisms/RandomRecipe"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

import { useAuthStore } from "@/store/useAuthStore"

import { useTheme } from "@/theme/ThemeContext"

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

    const { colors } = useTheme()

    const session = useAuthStore(
        state => state.session
    )

    function handleCategoryPress(
        category: Category
    ) {

        navigation.navigate("Category", {

            category
        })
    }

    function handleRecipePress(
        recipeId: string
    ) {

        navigation.navigate("RecipeDetail", {

            recipeId
        })
    }

    const header = (

        <View style={styles.header}>

            <View style={styles.heading}>

                <Text
                    style={[
                        styles.title,
                        {
                            color: colors.text
                        }
                    ]}
                >
                    Que cuisine-t-on aujourd'hui ?
                </Text>

                <Text
                    style={[
                        styles.subtitle,
                        {
                            color: colors.textSecondary
                        }
                    ]}
                >
                    Trouvez votre prochaine inspiration
                    culinaire.
                </Text>

            </View>

            <Button

                title="Scanner un QR Code"

                variant="secondary"

                onPress={() =>
                    navigation.navigate("QRScanner")
                }
            />

            <RandomRecipe

                onRecipePress={
                    handleRecipePress
                }
            />

            <View style={styles.sectionHeader}>

                <Text
                    style={[
                        styles.sectionTitle,
                        {
                            color: colors.text
                        }
                    ]}
                >
                    Explorer les catégories
                </Text>

                <Text
                    style={[
                        styles.sectionSubtitle,
                        {
                            color: colors.textSecondary
                        }
                    ]}
                >
                    Choisissez selon vos envies
                </Text>

            </View>

        </View>
    )

    return (
        <AppLayout

            title="CookNote"

            subtitle={`Bonjour ${session?.name ?? ""} 👋`}

            scrollable={false}

            padded={false}

            onProfilePress={() =>
                navigation.navigate("Profile")
            }
        >

            <CategoryGrid

                header={header}

                onCategoryPress={
                    handleCategoryPress
                }
            />

        </AppLayout>
    )
}

const styles = StyleSheet.create({

    header: {

        gap: spacing.xl
    },

    heading: {

        gap: spacing.sm
    },

    title: {

        fontSize: 26,

        lineHeight: 34,

        fontWeight: "700"
    },

    subtitle: {

        fontSize: 14,

        lineHeight: 21
    },

    sectionHeader: {

        gap: spacing.xs
    },

    sectionTitle: {

        fontSize: 20,

        fontWeight: "700"
    },

    sectionSubtitle: {

        fontSize: 13
    }
})

export default DiscoverScreen
