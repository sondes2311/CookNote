
import type {
    Recipe
} from "@/types/Recipe"

import type {
    AsyncStatus
} from "@/types/AsyncStatus"

type RecipeSearchState = {

    results: Recipe[]

    query: string

    status: AsyncStatus

    error: string | null
}

type RecipeSearchActions = {

    searchRecipes: (
        query: string
    ) => Promise<void>

    retry: () => Promise<void>

    clearSearch: () => void
}

type RecipeSearchStore =
    RecipeSearchState & RecipeSearchActions

export type {
    RecipeSearchState,
    RecipeSearchActions,
    RecipeSearchStore
}
