
type FavoritesState = {

    favorites: Record<string, string[]>
}

type FavoritesActions = {

    addFavorite: (
        recipeId: string
    ) => void

    removeFavorite: (
        recipeId: string
    ) => void

    toggleFavorite: (
        recipeId: string
    ) => void

    isFavorite: (
        recipeId: string
    ) => boolean

    getFavorites: () => string[]
}

type FavoritesStore =
    FavoritesState & FavoritesActions

type FavoritesPersistedState = Pick<
    FavoritesState,
    "favorites"
>

export type {
    FavoritesState,
    FavoritesActions,
    FavoritesStore,
    FavoritesPersistedState
}
