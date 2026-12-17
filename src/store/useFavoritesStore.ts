
import { create } from "zustand"

import { persist } from "zustand/middleware"

import {
    createPersistStorage
} from "@/store/storage"

import {
    useAuthStore
} from "@/store/useAuthStore"

import type {
    FavoritesStore,
    FavoritesPersistedState
} from "@/types/FavoritesStore"

// Récupérer l'utilisateur connecté

function getCurrentUserId(): string | null {

    const session =
        useAuthStore.getState().session

    return session?.id ?? null
}

// Store Zustand

const useFavoritesStore = create<FavoritesStore>()(

    persist(

        (set, get) => ({

            // État initial

            favorites: {},

            // Ajouter une recette aux favoris

            addFavorite: (recipeId) => {

                const userId = getCurrentUserId()

                if (!userId || !recipeId.trim()) {
                    return
                }

                const userFavorites =
                    get().favorites[userId] ?? []

                // Éviter les doublons

                if (userFavorites.includes(recipeId)) {
                    return
                }

                set(state => ({

                    favorites: {

                        ...state.favorites,

                        [userId]: [
                            ...userFavorites,
                            recipeId
                        ]
                    }
                }))
            },

            // Retirer une recette des favoris

            removeFavorite: (recipeId) => {

                const userId = getCurrentUserId()

                if (!userId) {
                    return
                }

                const userFavorites =
                    get().favorites[userId] ?? []

                set(state => ({

                    favorites: {

                        ...state.favorites,

                        [userId]: userFavorites.filter(

                            id => id !== recipeId

                        )
                    }
                }))
            },

            // Ajouter ou retirer automatiquement

            toggleFavorite: (recipeId) => {

                if (get().isFavorite(recipeId)) {

                    get().removeFavorite(recipeId)

                } else {

                    get().addFavorite(recipeId)

                }
            },

            // Vérifier si une recette est favorite

            isFavorite: (recipeId) => {

                const userId = getCurrentUserId()

                if (!userId) {
                    return false
                }

                const userFavorites =
                    get().favorites[userId] ?? []

                return userFavorites.includes(recipeId)
            },

            // Récupérer les favoris du compte connecté

            getFavorites: () => {

                const userId = getCurrentUserId()

                if (!userId) {
                    return []
                }

                return get().favorites[userId] ?? []
            }
        }),

        {
            name: "cooknote-favorites",

            storage:
                createPersistStorage<FavoritesPersistedState>(),

            partialize: (state): FavoritesPersistedState => ({

                favorites: state.favorites

            })
        }
    )
)

export {
    useFavoritesStore
}
