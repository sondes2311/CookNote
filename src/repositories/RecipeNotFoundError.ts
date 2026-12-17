
class RecipeNotFoundError extends Error {
    readonly recipeId: string

    constructor(recipeId: string) {
        super(`Recette introuvable : ${recipeId}`)

        this.name = "RecipeNotFoundError"
        this.recipeId = recipeId
    }
}

export {
    RecipeNotFoundError
}
