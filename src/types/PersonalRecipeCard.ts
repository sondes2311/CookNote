import type {
    Recipe
} from "@/types/Recipe"

type PersonalRecipeCardProps = {

    recipe: Recipe

    onRecipePress: (recipeId: string) => void

    onEdit: (recipeId: string) => void

    onDelete: (recipeId: string) => void
}

export type {
    PersonalRecipeCardProps
}