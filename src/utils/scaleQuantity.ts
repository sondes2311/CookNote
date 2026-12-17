
import type { Ingredient } from "@/types/Recipe"

function scaleQuantity(
    quantity: number,
    originalServings: number,
    targetServings: number
): number {

    if (!Number.isFinite(quantity) || quantity <= 0) {
        throw new Error("Quantité invalide.")
    }

    if (
        !Number.isInteger(originalServings) ||
        originalServings <= 0
    ) {
        throw new Error(
            "Nombre de personnes initial invalide."
        )
    }

    if (
        !Number.isInteger(targetServings) ||
        targetServings < 1 ||
        targetServings > 8
    ) {
        throw new Error(
            "Le nombre de personnes doit être entre 1 et 8."
        )
    }

    return (
        quantity * targetServings / originalServings
    )
}

function scaleIngredients(
    ingredients: Ingredient[],
    originalServings: number,
    targetServings: number
): Ingredient[] {

    return ingredients.map(ingredient => ({
        ...ingredient,

        quantity: scaleQuantity(
            ingredient.quantity,
            originalServings,
            targetServings
        )
    }))
}

function formatQuantity(quantity: number): string {
    return String(
        Number(quantity.toFixed(2))
    )
}

export {
    scaleQuantity,
    scaleIngredients,
    formatQuantity
}
