
import type {
    Recipe
} from "@/types/Recipe"

import type {
    RecipeFilters
} from "@/types/RecipeFilters"

const defaultRecipeFilters: RecipeFilters = {

    difficulty: "all",

    maxDuration: null
}

function filterRecipes(
    recipes: Recipe[],
    filters: RecipeFilters
): Recipe[] {

    return recipes.filter(recipe => {

        const matchesDifficulty =

            filters.difficulty === "all" ||

            recipe.difficulty ===
                filters.difficulty

        const matchesDuration =

            filters.maxDuration === null ||

            recipe.durationMin <=
                filters.maxDuration

        return (
            matchesDifficulty &&
            matchesDuration
        )
    })
}

function hasActiveFilters(
    filters: RecipeFilters
): boolean {

    return (

        filters.difficulty !== "all" ||

        filters.maxDuration !== null
    )
}

export {
    defaultRecipeFilters,
    filterRecipes,
    hasActiveFilters
}
