import type {
    RecipeFilters
} from "@/types/RecipeFilters"

type RecipeSearchResultsProps = {

    query: string

    filters: RecipeFilters

    onRecipePress: (recipeId: string) => void
}

export type {
    RecipeSearchResultsProps
}