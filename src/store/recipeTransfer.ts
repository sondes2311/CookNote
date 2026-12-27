import { useAuthStore } from "@/store/useAuthStore"
import { useRecipesStore } from "@/store/useRecipesStore"
import { recipeTransferRepository } from "@/repositories/recipeTransferRepository"
import type { Recipe, RecipeInput } from "@/types/Recipe"

function requireUserId(): string {
    const userId = useAuthStore.getState().session?.id

    if (!userId) {
        throw new Error("Vous devez être connecté.")
    }

    return userId
}

function ensureSameUser(userId: string): void {
    if (requireUserId() !== userId) {
        throw new Error("Le compte a changé pendant l'opération.")
    }
}

function normalize(value: string): string {
    return value.trim().toLowerCase().replace(/\s+/g, " ")
}

// L'identifiant et la photo sont volontairement exclus de la clé.
function recipeKey(recipe: Recipe | RecipeInput): string {
    return JSON.stringify([
        normalize(recipe.title),
        recipe.category,
        recipe.difficulty,
        recipe.durationMin,
        recipe.servings,
        recipe.ingredients.map(ingredient => [
            normalize(ingredient.name),
            ingredient.quantity,
            normalize(ingredient.unit)
        ]),
        recipe.steps.map(normalize)
    ])
}

async function exportPersonalRecipes(): Promise<boolean> {
    const userId = requireUserId()
    const recipes = useRecipesStore.getState().getPersonalRecipes()

    if (recipes.length === 0) {
        throw new Error("Vous n'avez aucune recette personnelle à exporter.")
    }

    ensureSameUser(userId)
    return recipeTransferRepository.exportFile(recipes, () => ensureSameUser(userId))
}

async function importPersonalRecipes(): Promise<{
    imported: number
    skipped: number
} | null> {

    const userId = requireUserId()
    const recipes = await recipeTransferRepository.importFile()

    if (!recipes) {
        return null
    }

    ensureSameUser(userId)

    const known = new Set(
        useRecipesStore.getState().getPersonalRecipes().map(recipeKey)
    )

    const prepared: RecipeInput[] = []
    let skipped = 0

    // Valider et préparer tout le fichier avant de modifier le store.
    for (const recipe of recipes) {
        const key = recipeKey(recipe)

        if (known.has(key)) {
            skipped += 1
            continue
        }

        const input = await recipeTransferRepository.prepareRecipe(recipe)
        ensureSameUser(userId)
        prepared.push(input)
        known.add(key)
    }

    let imported = 0
    const current = new Set(
        useRecipesStore.getState().getPersonalRecipes().map(recipeKey)
    )

    for (const input of prepared) {
        const key = recipeKey(input)
        ensureSameUser(userId)

        if (current.has(key)) {
            skipped += 1
            continue
        }

        // addRecipe génère un nouvel identifiant et persiste avec MMKV.
        useRecipesStore.getState().addRecipe(input)
        current.add(key)
        imported += 1
    }

    return { imported, skipped }
}

export { exportPersonalRecipes, importPersonalRecipes }
