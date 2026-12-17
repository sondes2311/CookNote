import type {
    Recipe
} from "@/types/Recipe"

type RecipeListCardProps = {

    recipe: Recipe

    onRecipePress: (recipeId: string) => void
}

export type {
    RecipeListCardProps
}