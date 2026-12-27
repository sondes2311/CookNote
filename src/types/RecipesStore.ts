
import type {
    Recipe,
    RecipeInput,
    Category
} from "@/types/Recipe"

import type {
    AsyncStatus
} from "@/types/AsyncStatus"

type RecipesRequest =
    | { type: "all" }
    | { type: "category"; category: Category }
    | { type: "search"; text: string }
    | { type: "random" }
    | { type: "detail"; id: string }

type RecipesState = {

    recipes: Recipe[]

    personalRecipes: Record<string, Recipe[]>

    selectedRecipe: Recipe | null

    randomRecipe: Recipe | null

    status: AsyncStatus

    error: string | null

    simulateErrors: boolean
pendingJournalRecipe: Recipe | null
    lastRequest: RecipesRequest | null
}

type RecipesActions = {
getCatalogForSelection: () => Promise<Recipe[]>
setPendingJournalRecipe: (
    recipe: Recipe | null
) => void
resolveRecipeById: (
    id: string
) => Promise<Recipe>
    loadRecipes: () => Promise<void>

    loadByCategory: (
        category: Category
    ) => Promise<void>

    searchRecipes: (
        text: string
    ) => Promise<void>

    loadRandomRecipe: () => Promise<void>

    loadRecipeById: (
        id: string
    ) => Promise<void>

    addRecipe: (
        input: RecipeInput
    ) => Recipe

    updateRecipe: (
        id: string,
        input: Partial<RecipeInput>
    ) => boolean

    deleteRecipe: (
        id: string
    ) => boolean

    getPersonalRecipes: () => Recipe[]

    setSimulateErrors: (
        enabled: boolean
    ) => void

    retry: () => Promise<void>

    clearError: () => void

    resetTransientState: () => void
}

type RecipesStore =
    RecipesState & RecipesActions

type RecipesPersistedState = Pick<
    RecipesState,
    "personalRecipes"
>

export type {
    RecipesRequest,
    RecipesState,
    RecipesActions,
    RecipesStore,
    RecipesPersistedState
}
