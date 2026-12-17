
import React, {
    useEffect
} from "react"

import {
    View,
    Pressable,
    ActivityIndicator,
    StyleSheet
} from "react-native"

import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    DiscoverStackParamList,
    MyRecipesStackParamList
} from "@/types/Navigation"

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

import RecipeDetailHeader from "@/components/atomic-design/organisms/RecipeDetailHeader"

import IngredientList from "@/components/atomic-design/organisms/IngredientList"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

type RecipeDetailScreenProps =

    NativeStackScreenProps<
        DiscoverStackParamList,
        "RecipeDetail"
    >

    |

    NativeStackScreenProps<
        MyRecipesStackParamList,
        "RecipeDetail"
    >

function RecipeDetailScreen(
    props: RecipeDetailScreenProps
) {

    const {
        navigation,
        route
    } = props

    const { recipeId } = route.params

    const { colors } = useTheme()

    // Store Zustand

    const recipe = useRecipesStore(
        state => state.selectedRecipe
    )

    const status = useRecipesStore(
        state => state.status
    )

    const error = useRecipesStore(
        state => state.error
    )

    const loadRecipeById = useRecipesStore(
        state => state.loadRecipeById
    )

    // Chargement de la recette

    useEffect(() => {

        void loadRecipeById(recipeId)

    }, [
        recipeId,
        loadRecipeById
    ])

    function handleRetry() {

        void loadRecipeById(recipeId)
    }

    function handleBack() {

        navigation.goBack()
    }

    return (
        <AppLayout

            title="Détail recette"

            subtitle="CookNote"

            scrollable={true}

            padded={true}
        >

            <View style={styles.container}>

                {/* Bouton de retour */}

                <Pressable

                    onPress={handleBack}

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

                {/* État de chargement */}

                {status === "loading" ||
                status === "idle" ? (

                    <View style={styles.stateContainer}>

                        <ActivityIndicator

                            size="large"

                            color={colors.primary}
                        />

                        <Text>

                            Chargement de la recette...

                        </Text>

                    </View>

                ) : status === "error" ? (

                    /* État d'erreur */

                    <View style={styles.stateContainer}>

                        <Text style={styles.stateIcon}>

                            ⚠️

                        </Text>

                        <Text
                            style={[
                                styles.stateTitle,
                                {
                                    color: colors.text
                                }
                            ]}
                        >

                            Impossible de charger
                            la recette

                        </Text>

                        <Text
                            style={{
                                color: colors.error,

                                textAlign: "center"
                            }}
                        >

                            {error ??
                                "Une erreur est survenue."}

                        </Text>

                        <Button

                            title="Réessayer"

                            onPress={handleRetry}
                        />

                    </View>

                ) : recipe &&
                    recipe.id === recipeId ? (

                    /* Affichage de la recette */

                    <>

                        <RecipeDetailHeader

                            recipe={recipe}
                        />

                        <IngredientList

                            ingredients={recipe.ingredients}

                            servings={recipe.servings}
                        />

                    </>

                ) : (

                    /* Recette introuvable */

                    <View style={styles.stateContainer}>

                        <Text style={styles.stateIcon}>

                            🍽️

                        </Text>

                        <Text
                            style={[
                                styles.stateTitle,
                                {
                                    color: colors.text
                                }
                            ]}
                        >

                            Recette introuvable

                        </Text>

                        <Text
                            style={{
                                color: colors.textSecondary,

                                textAlign: "center"
                            }}
                        >

                            Cette recette n'est pas
                            disponible.

                        </Text>

                        <Button

                            title="Retour"

                            variant="secondary"

                            onPress={handleBack}
                        />

                    </View>

                )}

            </View>

        </AppLayout>
    )
}

const styles = StyleSheet.create({

    container: {

        gap: spacing.lg,

        paddingBottom: spacing.xxl
    },

    backButton: {

        alignSelf: "flex-start",

        paddingVertical: spacing.sm
    },

    backText: {

        fontSize: 15,

        fontWeight: "600"
    },

    stateContainer: {

        minHeight: 350,

        alignItems: "center",

        justifyContent: "center",

        padding: spacing.lg,

        gap: spacing.lg
    },

    stateIcon: {

        fontSize: 50,

        lineHeight: 64
    },

    stateTitle: {

        fontSize: 20,

        fontWeight: "700",

        textAlign: "center"
    }
})

export default RecipeDetailScreen
