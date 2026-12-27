import type {
    Recipe,
    RecipeInput
} from "@/types/Recipe"

import type {
    RecipeFormData,
    IngredientForm,
    StepForm
} from "@/types/RecipeForm"

import {
    generateId
} from "@/utils/password"

function createEmptyIngredient(): IngredientForm {

    return {

        id: generateId(),

        name: "",

        quantity: "",

        unit: ""
    }
}

function createEmptyStep(): StepForm {

    return {

        id: generateId(),

        description: ""
    }
}

function createInitialRecipeForm(
    recipe?: Recipe
): RecipeFormData {

    if (recipe) {

        return {

            title: recipe.title,

            category: recipe.category,

            difficulty: recipe.difficulty,

            durationMin: String(
                recipe.durationMin
            ),

            servings: String(
                recipe.servings
            ),

            image: recipe.image,

            ingredients: recipe.ingredients.map(
                ingredient => ({

                    id: generateId(),

                    name: ingredient.name,

                    quantity: String(
                        ingredient.quantity
                    ),

                    unit: ingredient.unit

                })
            ),

            steps: recipe.steps.map(
                step => ({

                    id: generateId(),

                    description: step

                })
            )
        }
    }

    return {

        title: "",

        category: "plat",

        difficulty: "facile",

        durationMin: "",

        servings: "2",

        image: "default.jpg",

        ingredients: [
            createEmptyIngredient()
        ],

        steps: [
            createEmptyStep()
        ]
    }
}

function parseFormNumber(
    value: string
): number {

    const normalized = value
        .trim()
        .replace(",", ".")

    return normalized.length > 0
        ? Number(normalized)
        : NaN
}

function toRecipeInput(
    form: RecipeFormData
): RecipeInput {

    return {

        title: form.title.trim(),

        category: form.category,

        difficulty: form.difficulty,

        durationMin: parseFormNumber(
            form.durationMin
        ),

        servings: parseFormNumber(
            form.servings
        ),

        image: form.image.trim(),

        ingredients: form.ingredients.map(
            ingredient => ({

                name: ingredient.name.trim(),

                quantity: parseFormNumber(
                    ingredient.quantity
                ),

                unit: ingredient.unit.trim()

            })
        ),

        steps: form.steps.map(
            step => step.description.trim()
        )
    }
}

export {
    createEmptyIngredient,
    createEmptyStep,
    createInitialRecipeForm,
    toRecipeInput
}