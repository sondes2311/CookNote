
import { create } from "zustand"

import type {
    RecipeSearchStore
} from "@/types/RecipeSearchStore"

import {
    recipeRepository
} from "@/repositories/recipeRepository"

import {
    useAuthStore
} from "@/store/useAuthStore"

let requestVersion = 0

const useRecipeSearchStore =
    create<RecipeSearchStore>((set, get) => ({

        results: [],

        query: "",

        status: "idle",

        error: null,

        searchRecipes: async (query) => {

            const normalizedQuery =
                query.trim()

            const currentRequest =
                ++requestVersion

            set({

                query: normalizedQuery,

                results: [],

                status: "loading",

                error: null
            })

            try {

                const results = normalizedQuery

                    ? await recipeRepository.search(
                        normalizedQuery
                    )

                    : await recipeRepository.getAll()

                if (
                    currentRequest !== requestVersion
                ) {
                    return
                }

                set({

                    results,

                    status: "success",

                    error: null
                })

            } catch (error: unknown) {

                if (
                    currentRequest !== requestVersion
                ) {
                    return
                }

                set({

                    results: [],

                    status: "error",

                    error: error instanceof Error

                        ? error.message

                        : "Impossible de charger les recettes."
                })
            }
        },

        retry: async () => {

            await get().searchRecipes(
                get().query
            )
        },

        clearSearch: () => {

            requestVersion++

            set({

                results: [],

                query: "",

                status: "idle",

                error: null
            })
        }
    }))

useAuthStore.subscribe((state, previousState) => {

    if (
        state.session?.id !==
        previousState.session?.id
    ) {

        useRecipeSearchStore
            .getState()
            .clearSearch()
    }
})

export {
    useRecipeSearchStore
}
