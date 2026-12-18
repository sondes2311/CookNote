
import React, {
    useEffect,
    useState
} from "react"
import {
    View,
    Pressable,
    ActivityIndicator,
    StyleSheet
} from "react-native"
import PreparationSteps from "@/components/atomic-design/organisms/PreparationSteps"
import AddToShoppingButton from "@/components/atomic-design/molecules/AddToShoppingButton"
import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"
import RecipeQRCode from "@/components/atomic-design/molecules/RecipeQRCode"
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

import {
    scaleQuantity
} from "@/utils/scaleQuantity"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import RecipeDetailHeader from "@/components/atomic-design/organisms/RecipeDetailHeader"

import IngredientList from "@/components/atomic-design/organisms/IngredientList"

import ServingsSelector from "@/components/atomic-design/molecules/ServingsSelector"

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

    // État des portions

    const [selection, setSelection] =
        useState<{
            recipeId: string
            servings: number
        } | null>(null)

    // Recette actuellement sélectionnée

    const currentRecipe =
        recipe?.id === recipeId
            ? recipe
            : null

    // Nombre de portions

    const servings =
        selection?.recipeId === recipeId

            ? selection.servings

            : currentRecipe?.servings ?? 1

    // Chargement de la recette

    useEffect(() => {

        setSelection(null)

        loadRecipeById(recipeId)

    }, [
        recipeId,
        loadRecipeById
    ])

    // Recalcul des ingrédients

    const scaledIngredients = currentRecipe

        ? currentRecipe.ingredients.map(
            ingredient => ({

                ...ingredient,

                quantity: scaleQuantity(

                    ingredient.quantity,

                    currentRecipe.servings,

                    servings
                )
            })
        )

        : []

    // Modification du nombre de portions

    function handleServingsChange(value: number) {

        if (
            Number.isInteger(value) &&
            value >= 1 &&
            value <= 8
        ) {

            setSelection({

                recipeId,

                servings: value
            })
        }
    }

    // Relancer le chargement

    function handleRetry() {

        loadRecipeById(recipeId)
    }

    // Navigation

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
                            style={[styles.centeredText, { color: colors.error }]}
                        >

                            {error ??
                                "Une erreur est survenue."}

                        </Text>

                        <Button

                            title="Réessayer"

                            onPress={handleRetry}
                        />

                    </View>

                ) : currentRecipe ? (

                    <>

                        {/* Informations de la recette */}
<RecipeQRCode

    recipeId={currentRecipe.id}

    recipeTitle={currentRecipe.title}
/>
                        <RecipeDetailHeader

                            recipe={currentRecipe}

                            servings={servings}
                        />

                        {/* Sélecteur de portions */}

                        <ServingsSelector

                            servings={servings}

                            originalServings={
                                currentRecipe.servings
                            }

                            onServingsChange={
                                handleServingsChange
                            }
                        />

                        {/* Liste des ingrédients */}

                      <IngredientList

    ingredients={
        scaledIngredients
    }

    servings={servings}
/>

<AddToShoppingButton

    recipe={currentRecipe}

    servings={servings}
/>

<PreparationSteps

    steps={currentRecipe.steps}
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
                            style={[styles.centeredText, { color: colors.textSecondary }]}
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
    centeredText: { textAlign: "center" },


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
