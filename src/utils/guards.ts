
import type {
    Recipe,
    Ingredient,
    Category,
    Difficulty
} from "@/types/Recipe"

const categories: Category[] = [
    "entree",
    "plat",
    "dessert",
    "petit-dejeuner",
    "collation"
]

const difficulties: Difficulty[] = [
    "facile",
    "moyen",
    "difficile"
]

function isObject(
    value: unknown
): value is Record<string, unknown> {
    return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
    )
}

function isNonEmptyString(
    value: unknown
): value is string {
    return (
        typeof value === "string" &&
        value.trim().length > 0
    )
}

function isPositiveNumber(
    value: unknown
): value is number {
    return (
        typeof value === "number" &&
        Number.isFinite(value) &&
        value > 0
    )
}

function isCategory(
    value: unknown
): value is Category {
    return categories.some(
        category => category === value
    )
}

function isDifficulty(
    value: unknown
): value is Difficulty {
    return difficulties.some(
        difficulty => difficulty === value
    )
}

function isIngredient(
    value: unknown
): value is Ingredient {
    if (!isObject(value)) {
        return false
    }

    return (
        isNonEmptyString(value.name) &&
        isPositiveNumber(value.quantity) &&
        isNonEmptyString(value.unit)
    )
}

function isRecipe(
    value: unknown
): value is Recipe {
    if (!isObject(value)) {
        return false
    }

    return (
        isNonEmptyString(value.id) &&

        isNonEmptyString(value.title) &&

        isCategory(value.category) &&

        isDifficulty(value.difficulty) &&

        isPositiveNumber(value.durationMin) &&

        isPositiveNumber(value.servings) &&
        Number.isInteger(value.servings) &&
        value.servings <= 8 &&

        isNonEmptyString(value.image) &&

        Array.isArray(value.ingredients) &&
        value.ingredients.length > 0 &&
        value.ingredients.every(isIngredient) &&

        Array.isArray(value.steps) &&
        value.steps.length > 0 &&
        value.steps.every(isNonEmptyString)
    )
}

export {
    isObject,
    isNonEmptyString,
    isPositiveNumber,
    isCategory,
    isDifficulty,
    isIngredient,
    isRecipe
}
