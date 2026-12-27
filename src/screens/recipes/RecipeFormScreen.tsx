import React, {
    useState
} from "react"
import { useDialog } from "@/context/DialogContext"
import {
    View
} from "react-native"

import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    MyRecipesStackParamList
} from "@/types/Navigation"

import {
    createInitialRecipeForm,
    toRecipeInput
} from "@/utils/recipeForm"

import {
    validateRecipe
} from "@/utils/validators"

import {
    useAuthStore
} from "@/store/useAuthStore"

import {
    useRecipesStore
} from "@/store/useRecipesStore"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import RecipeForm from "@/components/atomic-design/organisms/RecipeForm"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

import {
    spacing
} from "@/theme/spacing"

type RecipeFormScreenProps = NativeStackScreenProps<
    MyRecipesStackParamList,
    "RecipeForm"
>

function RecipeFormScreen(
    props: RecipeFormScreenProps
) {

    const {
        navigation,
        route
    } = props

    const recipeId = route.params?.recipeId
const {

    showDialog,

    showSuccess,

    showWarning,

    showError

} = useDialog()
    const isEditing = recipeId !== undefined

    const userId = useAuthStore(
        state => state.session?.id
    )

    const existingRecipe = useRecipesStore(
        state => {

            if (!userId || !recipeId) {

                return undefined
            }

            return state.personalRecipes[userId]?.find(
                recipe => recipe.id === recipeId
            )
        }
    )

    const addRecipe = useRecipesStore(
        state => state.addRecipe
    )

    const updateRecipe = useRecipesStore(
        state => state.updateRecipe
    )

    const [form, setForm] = useState(
        () => createInitialRecipeForm(
            existingRecipe
        )
    )

    function handleSubmit() {

        const input = toRecipeInput(form)

        if (
            !Number.isInteger(input.durationMin) ||
            input.durationMin <= 0 ||
            !Number.isInteger(input.servings) ||
            input.servings <= 0 ||
            input.ingredients.some(
                ingredient =>
                    !Number.isFinite(ingredient.quantity) ||
                    ingredient.quantity <= 0
            )
        ) {

            showWarning(

    "Valeurs invalides",

    "Vérifiez la durée, les portions et les quantités."
)

            return
        }

        const errors = validateRecipe(input)

        if (Object.keys(errors).length > 0) {
showWarning(

    "Formulaire invalide",

    Object.values(errors)
        .flat()
        .map(value => String(value))
        .join("\n")
)

            return
        }

        try {

            if (recipeId !== undefined) {

                const updated = updateRecipe(
                    recipeId,
                    input
                )

                if (!updated) {

                    throw new Error(
                        "Recette introuvable."
                    )
                }

            } else {

                addRecipe(input)
            }

          showSuccess(

    "Succès",

    isEditing

        ? "Recette modifiée avec succès."

        : "Recette créée avec succès.",

    [
        {
            text: "Continuer",

            onPress: () =>
                navigation.goBack()
        }
    ]
)

        } catch (error: unknown) {

            showError(

    "Erreur",

    error instanceof Error

        ? error.message

        : "Impossible d'enregistrer la recette."
)
        }
    }

   function handleCancel() {

    showDialog(

        "Quitter le formulaire ?",

        "Les modifications non enregistrées seront perdues.",

        [

            {
                text: "Quitter",

                style: "destructive",

                onPress: () =>
                    navigation.goBack()
            },

            {
                text: "Continuer la modification",

                style: "cancel"
            }
        ],

        "warning"
    )
}

    return (

        <AppLayout

            title={
                isEditing
                    ? "Modifier la recette"
                    : "Nouvelle recette"
            }

            subtitle="CookNote"

            scrollable

            padded
        >

            {isEditing && !existingRecipe ? (

                <View style={{ gap: spacing.lg }}>

                    <Text>
                        Recette personnelle introuvable.
                    </Text>

                    <Button

                        title="Retour"

                        onPress={() =>
                            navigation.goBack()
                        }
                    />

                </View>

            ) : (

                <RecipeForm

                    form={form}

                    isEditing={isEditing}

                    onChange={setForm}

                    onSubmit={handleSubmit}

                    onCancel={handleCancel}
                />

            )}

        </AppLayout>
    )
}

export default RecipeFormScreen