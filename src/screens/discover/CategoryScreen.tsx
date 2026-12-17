
import React, {
    useCallback
} from "react"

import {
    View,
    FlatList,
    ActivityIndicator,
    Pressable,
    StyleSheet
} from "react-native"

import {
    useFocusEffect
} from "@react-navigation/native"

import type {
    ListRenderItem
} from "react-native"

import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    DiscoverStackParamList
} from "@/types/Navigation"

import type {
    Recipe
} from "@/types/Recipe"

import {
    categories
} from "@/constants/categories"

import {
    useRecipesStore
} from "@/store/useRecipesStore"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

import RecipeListCard from "@/components/atomic-design/molecules/RecipeListCard"

type CategoryScreenProps = NativeStackScreenProps<
    DiscoverStackParamList,
    "Category"
>

function CategoryScreen(props: CategoryScreenProps) {

    const {
        navigation,
        route
    } = props

    const { category } = route.params

    const {
        colors,
        isDark
    } = useTheme()

    const categoryInfo = categories.find(
        item => item.id === category
    )

    const recipes = useRecipesStore(
        state => state.recipes
    )

    const status = useRecipesStore(
        state => state.status
    )

    const error = useRecipesStore(
        state => state.error
    )

    const loadByCategory = useRecipesStore(
        state => state.loadByCategory
    )

    const lastRequest = useRecipesStore(
        state => state.lastRequest
    )

    // Recharger la catégorie lorsque
    // l'utilisateur revient sur cet écran

    useFocusEffect(

        useCallback(() => {

            void loadByCategory(category)

        }, [
            category,
            loadByCategory
        ])
    )

    const categoryRecipes = recipes.filter(
        recipe => recipe.category === category
    )

    const isCurrentRequest =
        lastRequest?.type === "category" &&
        lastRequest.category === category

    function handleRetry() {

        void loadByCategory(category)
    }

    function handleRecipePress(
        recipeId: string
    ) {

        navigation.navigate("RecipeDetail", {

            recipeId
        })
    }

    const renderItem: ListRenderItem<Recipe> =
        ({ item }) => (

            <RecipeListCard

                recipe={item}

                onRecipePress={
                    handleRecipePress
                }
            />
        )

    const header = (

        <View style={styles.header}>

            <Pressable

                onPress={() =>
                    navigation.goBack()
                }

                accessibilityRole="button"

                accessibilityLabel="Retour"

                style={styles.backButton}
            >

                <Text
                    style={[
                        styles.backText,
                        {
                            color: colors.primary
                        }
                    ]}
                >

                    ← Retour

                </Text>

            </Pressable>

            <View
                style={[
                    styles.banner,
                    {
                        backgroundColor: categoryInfo

                            ? (
                                isDark

                                    ? categoryInfo.darkColor

                                    : categoryInfo.lightColor
                            )

                            : colors.surface
                    }
                ]}
            >

                <Text style={styles.emoji}>

                    {categoryInfo?.emoji ?? "🍽️"}

                </Text>

                <Text
                    style={[
                        styles.bannerTitle,
                        {
                            color: colors.text
                        }
                    ]}
                >

                    {categoryInfo?.title ?? category}

                </Text>

                <Text
                    style={[
                        styles.bannerSubtitle,
                        {
                            color: colors.textSecondary
                        }
                    ]}
                >

                    Découvrez de nouvelles inspirations
                    culinaires.

                </Text>

            </View>

        </View>
    )

    return (
        <AppLayout

            title={
                categoryInfo?.title ?? category
            }

            subtitle="Explorer les recettes"

            padded={false}

            scrollable={false}
        >

            <View style={styles.container}>

                {!isCurrentRequest ||
                status === "loading" ||
                status === "idle" ? (

                    <View style={styles.feedback}>

                        {header}

                        <View style={styles.stateContainer}>

                            <ActivityIndicator

                                size="large"

                                color={colors.primary}
                            />

                            <Text>

                                Chargement des recettes...

                            </Text>

                        </View>

                    </View>

                ) : status === "error" ? (

                    <View style={styles.feedback}>

                        {header}

                        <View style={styles.stateContainer}>

                            <Text style={styles.stateIcon}>

                                ⚠️

                            </Text>

                            <Text
                                style={{
                                    color: colors.error,

                                    textAlign: "center"
                                }}
                            >

                                {error ??
                                    "Impossible de charger les recettes."}

                            </Text>

                            <Button

                                title="Réessayer"

                                onPress={handleRetry}
                            />

                        </View>

                    </View>

                ) : (

                    <FlatList

                        data={categoryRecipes}

                        renderItem={renderItem}

                        keyExtractor={item => item.id}

                        showsVerticalScrollIndicator={false}

                        contentContainerStyle={
                            styles.listContent
                        }

                        ListHeaderComponent={

                            <View style={styles.listHeader}>

                                {header}

                                <View style={styles.section}>

                                    <Text
                                        style={[
                                            styles.sectionTitle,
                                            {
                                                color: colors.text
                                            }
                                        ]}
                                    >

                                        Les recettes

                                    </Text>

                                    <Text
                                        style={{
                                            color:
                                                colors.textSecondary
                                        }}
                                    >

                                        {categoryRecipes.length}
                                        {" recette(s)"}

                                    </Text>

                                </View>

                            </View>
                        }

                        ListEmptyComponent={

                            <View style={styles.stateContainer}>

                                <Text style={styles.stateIcon}>

                                    🍽️

                                </Text>

                                <Text
                                    style={[
                                        styles.sectionTitle,
                                        {
                                            color: colors.text
                                        }
                                    ]}
                                >

                                    Aucune recette disponible

                                </Text>

                                <Text
                                    style={{
                                        color: colors.textSecondary,

                                        textAlign: "center"
                                    }}
                                >

                                    Cette catégorie ne contient
                                    aucune recette.

                                </Text>

                                <Button

                                    title="Actualiser"

                                    variant="secondary"

                                    onPress={handleRetry}
                                />

                            </View>
                        }
                    />

                )}

            </View>

        </AppLayout>
    )
}

const styles = StyleSheet.create({

    container: {

        flex: 1
    },

    feedback: {

        flex: 1,

        padding: spacing.lg
    },

    header: {

        gap: spacing.lg
    },

    backButton: {

        alignSelf: "flex-start",

        paddingVertical: spacing.sm
    },

    backText: {

        fontSize: 15,

        fontWeight: "600"
    },

    banner: {

        minHeight: 180,

        borderRadius: 20,

        alignItems: "center",

        justifyContent: "center",

        padding: spacing.xl,

        gap: spacing.md
    },

    emoji: {

        fontSize: 56,

        lineHeight: 66
    },

    bannerTitle: {

        fontSize: 24,

        fontWeight: "700",

        textAlign: "center"
    },

    bannerSubtitle: {

        fontSize: 13,

        lineHeight: 20,

        textAlign: "center"
    },

    listContent: {

        padding: spacing.lg,

        paddingBottom: spacing.xl,

        gap: spacing.md
    },

    listHeader: {

        gap: spacing.xl,

        marginBottom: spacing.sm
    },

    section: {

        flexDirection: "row",

        alignItems: "center",

        justifyContent: "space-between"
    },

    sectionTitle: {

        fontSize: 19,

        fontWeight: "700"
    },

    stateContainer: {

        minHeight: 230,

        alignItems: "center",

        justifyContent: "center",

        gap: spacing.lg,

        padding: spacing.lg
    },

    stateIcon: {

        fontSize: 45,

        lineHeight: 56
    }
})

export default CategoryScreen
