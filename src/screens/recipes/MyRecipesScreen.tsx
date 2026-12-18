import React, {
    useState,
    useCallback
} from "react"
import { useDialog } from "@/context/DialogContext"
import {
    View,
    FlatList,
    ActivityIndicator,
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
    MyRecipesStackParamList
} from "@/types/Navigation"

import type {
    Recipe
} from "@/types/Recipe"

import type {
    RecipeSegmentValue
} from "@/types/RecipeSegment"

import {
    useAuthStore
} from "@/store/useAuthStore"

import {
    useRecipesStore
} from "@/store/useRecipesStore"

import {
    useFavoritesStore
} from "@/store/useFavoritesStore"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import RecipeTransferActions from "@/components/atomic-design/organisms/RecipeTransferActions"

import RecipeSegment from "@/components/atomic-design/molecules/RecipeSegment"

import RecipeListCard from "@/components/atomic-design/molecules/RecipeListCard"

import PersonalRecipeCard from "@/components/atomic-design/molecules/PersonalRecipeCard"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

type MyRecipesScreenProps = NativeStackScreenProps<
    MyRecipesStackParamList,
    "MyRecipes"
>
const emptyRecipes: Recipe[] = []

const emptyFavorites: string[] = []

function MyRecipesScreen(
    props: MyRecipesScreenProps
) {

    const { navigation } = props

    const { colors } = useTheme()
    const { showDialog, showError } = useDialog()
    // Segment sélectionné

    const [segment, setSegment] =
        useState<RecipeSegmentValue>("favorites")

    // Utilisateur connecté

    const userId = useAuthStore(
        state => state.session?.id
    )

    // Catalogue

    const recipes = useRecipesStore(
        state => state.recipes
    )

    const status = useRecipesStore(
        state => state.status
    )

    const error = useRecipesStore(
        state => state.error
    )

    const loadRecipes = useRecipesStore(
        state => state.loadRecipes
    )

    // Recettes personnelles

    const personalRecipes = useRecipesStore(
        state => userId

            ? state.personalRecipes[userId]
            ?? emptyRecipes

            : emptyRecipes
    )

    const deleteRecipe = useRecipesStore(
        state => state.deleteRecipe
    )

    // Favoris de l'utilisateur

    const favoriteIds = useFavoritesStore(
        state => userId

            ? state.favorites[userId]
            ?? emptyFavorites

            : emptyFavorites
    )

    const removeFavorite = useFavoritesStore(
        state => state.removeFavorite
    )

    // Chargement du catalogue

    useFocusEffect(

        useCallback(() => {

            if (!userId) {
                return
            }

            loadRecipes()

        }, [loadRecipes, userId])
    )

    // Données dérivées

    const allRecipes = [

        ...recipes,

        ...personalRecipes
    ]

    const favoriteRecipes = allRecipes.filter(
        recipe => favoriteIds.includes(recipe.id)
    )

    const displayedRecipes =

        segment === "favorites"

            ? favoriteRecipes

            : personalRecipes

    // Navigation vers le détail

    function handleRecipePress(recipeId: string) {

        navigation.navigate("RecipeDetail", {

            recipeId
        })
    }

    // Créer une recette

    function handleCreate() {

        navigation.navigate("RecipeForm")
    }

    // Modifier une recette

    function handleEdit(recipeId: string) {

        navigation.navigate("RecipeForm", {

            recipeId
        })
    }

    // Supprimer avec confirmation

    function handleDelete(recipeId: string) {

        const recipe = personalRecipes.find(

            item => item.id === recipeId
        )

        if (!recipe) {

            return
        }

        showDialog(

            "Supprimer la recette",

            `Voulez-vous vraiment supprimer « ${recipe.title} » ?`,

            [

                {
                    text: "Supprimer",

                    style: "destructive",

                    onPress: () => {

                        try {

                            const deleted =
                                deleteRecipe(recipeId)

                            if (!deleted) {

                                showError(

                                    "Erreur",

                                    "La recette n'a pas pu être supprimée."
                                )

                                return
                            }

                            removeFavorite(recipeId)

                        } catch (caughtError: unknown) {

                            showError(

                                "Erreur",

                                caughtError instanceof Error

                                    ? caughtError.message

                                    : "Impossible de supprimer la recette."
                            )
                        }
                    }
                },

                {
                    text: "Annuler",

                    style: "cancel"
                }
            ],

            "danger"
        )
    }

    // Affichage d'une recette

    const renderItem: ListRenderItem<Recipe> =
        ({ item }) => {

            if (segment === "personal") {

                return (
                    <PersonalRecipeCard

                        recipe={item}

                        onRecipePress={
                            handleRecipePress
                        }

                        onEdit={handleEdit}

                        onDelete={handleDelete}
                    />
                )
            }

            return (
                <RecipeListCard

                    recipe={item}

                    onRecipePress={
                        handleRecipePress
                    }
                />
            )
        }

    return (
        <AppLayout

            title="Mes recettes"

            subtitle="Votre collection culinaire"

            scrollable={false}

            padded={false}
        >

            <View style={styles.container}>

                <View style={styles.header}>

                    {/* Statistiques */}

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
                                ♥
                            </Text>

                            <Text
                                style={[
                                    styles.statValue,
                                    {
                                        color: colors.primary
                                    }
                                ]}
                            >
                                {favoriteIds.length}
                            </Text>

                            <Text style={{
                                color: colors.textSecondary
                            }}>
                                Favoris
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
                                👨‍🍳
                            </Text>

                            <Text
                                style={[
                                    styles.statValue,
                                    {
                                        color: colors.primary
                                    }
                                ]}
                            >
                                {personalRecipes.length}
                            </Text>

                            <Text style={{
                                color: colors.textSecondary
                            }}>
                                Mes créations
                            </Text>

                        </View>

                    </View>

                    {/* Nouvelle recette */}

                    <Button

                        title="+ Nouvelle recette"

                        onPress={handleCreate}
                    />

                    {/* Segments */}

                    <RecipeSegment

                        value={segment}

                        onChange={setSegment}
                    />

                    {segment === "personal" && (
                        <RecipeTransferActions
                            hasRecipes={personalRecipes.length > 0}
                        />
                    )}

                </View>

                {/* Chargement des favoris */}

                {segment === "favorites" &&
                    (
                        status === "loading" ||
                        status === "idle"
                    ) ? (

                    <View style={styles.stateContainer}>

                        <ActivityIndicator

                            size="large"

                            color={colors.primary}
                        />

                        <Text>
                            Chargement des favoris...
                        </Text>

                    </View>

                ) : segment === "favorites" &&
                    status === "error" ? (

                    <View style={styles.stateContainer}>

                        <Text style={styles.stateIcon}>
                            ⚠️
                        </Text>

                        <Text style={[styles.centeredText, { color: colors.error }]}>
                            {error ??
                                "Impossible de charger les recettes."}
                        </Text>

                        <Button

                            title="Réessayer"

                            onPress={() => {
                                loadRecipes()
                            }}
                        />

                    </View>

                ) : (

                    <FlatList

                        data={displayedRecipes}

                        renderItem={renderItem}

                        keyExtractor={item => item.id}

                        showsVerticalScrollIndicator={false}

                        contentContainerStyle={
                            styles.listContent
                        }

                        ListEmptyComponent={

                            <View style={styles.stateContainer}>

                                <Text style={styles.stateIcon}>

                                    {segment === "favorites"

                                        ? "♡"

                                        : "👨‍🍳"}

                                </Text>

                                <Text
                                    style={[
                                        styles.emptyTitle,
                                        {
                                            color: colors.text
                                        }
                                    ]}
                                >

                                    {segment === "favorites"

                                        ? "Aucun favori"

                                        : "Aucune recette personnelle"}

                                </Text>

                                <Text
                                    style={[styles.centeredText, styles.descriptionLineHeight, { color: colors.textSecondary }]}
                                >

                                    {segment === "favorites"

                                        ? "Explorez le catalogue et ajoutez vos recettes préférées."

                                        : "Créez votre première recette et retrouvez-la ici."}

                                </Text>

                                {segment === "personal" && (

                                    <Button

                                        title="Créer une recette"

                                        onPress={handleCreate}
                                    />

                                )}

                            </View>
                        }
                    />

                )}

            </View>

        </AppLayout>
    )
}

const styles = StyleSheet.create({
    centeredText: { textAlign: "center" },
    descriptionLineHeight: { lineHeight: 22 },


    container: {

        flex: 1
    },

    header: {

        padding: spacing.lg,

        gap: spacing.lg
    },

    statistics: {

        flexDirection: "row",

        gap: spacing.md
    },

    statCard: {

        flex: 1,

        borderWidth: 1,

        borderRadius: 16,

        padding: spacing.lg,

        alignItems: "center",

        justifyContent: "center",

        gap: spacing.xs
    },

    statIcon: {

        fontSize: 28,

        lineHeight: 38
    },

    statValue: {

        fontSize: 28,

        fontWeight: "700"
    },

    listContent: {

        paddingHorizontal: spacing.lg,

        paddingBottom: spacing.xl,

        gap: spacing.md
    },

    stateContainer: {

        minHeight: 240,

        alignItems: "center",

        justifyContent: "center",

        padding: spacing.xl,

        gap: spacing.lg
    },

    stateIcon: {

        fontSize: 56,

        lineHeight: 68
    },

    emptyTitle: {

        fontSize: 20,

        fontWeight: "700",

        textAlign: "center"
    }
})

export default MyRecipesScreen
