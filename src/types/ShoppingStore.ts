import type {
    Recipe
} from "@/types/Recipe"

import type {
    ShoppingItem,
    ShoppingSection
} from "@/types/ShoppingItem"

type ShoppingState = {

    items: Record<string, ShoppingItem[]>
}

type ShoppingActions = {

    addRecipeIngredients: (
        recipe: Recipe,
        targetServings: number
    ) => void

    toggleItem: (
        itemId: string
    ) => void

    removeItem: (
        itemId: string
    ) => void

    toggleItems: (itemIds: string[]) => void

    removeItems: (itemIds: string[]) => void

    removeChecked: () => void


    clearShoppingList: () => void

    getItems: () => ShoppingItem[]

    getSections: () => ShoppingSection[]

    getUncheckedCount: () => number
}

type ShoppingStore =
    ShoppingState & ShoppingActions

type ShoppingPersistedState = Pick<
    ShoppingState,
    "items"
>

export type {
    ShoppingState,
    ShoppingActions,
    ShoppingStore,
    ShoppingPersistedState
}
