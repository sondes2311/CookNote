import { create } from "zustand"

import { persist } from "zustand/middleware"

import {
    createPersistStorage
} from "@/store/storage"

import {
    useAuthStore
} from "@/store/useAuthStore"

import {
    recipeRepository
} from "@/repositories/recipeRepository"

import {
    generateId
} from "@/utils/password"

import {
    validateRecipe
} from "@/utils/validators"

import type {
    Recipe
} from "@/types/Recipe"

import type {
    RecipesStore,
    RecipesPersistedState
} from "@/types/RecipesStore"

// Récupérer l'utilisateur connecté

function getCurrentUserId(): string {

    const session =
        useAuthStore.getState().session

    if (!session) {

        throw new Error(
            "Vous devez être connecté."
        )
    }

    return session.id
}

// Gestion des erreurs

function getErrorMessage(
    error: unknown
): string {

    return error instanceof Error
        ? error.message
        : "Une erreur est survenue."
}

// Éviter les résultats asynchrones obsolètes

let requestVersion = 0

const useRecipesStore = create<RecipesStore>()(

    persist(

        (set, get) => ({

            // État initial

            recipes: [],

            personalRecipes: {},

            selectedRecipe: null,

            randomRecipe: null,
            pendingJournalRecipe: null,

            status: "idle",

            error: null,

            simulateErrors: false,

            lastRequest: null,

            // Catalogue complet pour la sélection

            getCatalogForSelection: async () => {

                return recipeRepository.getAll()
            },

            // Rechercher une recette du catalogue ou personnelle

            resolveRecipeById: async (id) => {

                const personalRecipe =
                    get()
                        .getPersonalRecipes()
                        .find(recipe => recipe.id === id)

                if (personalRecipe) {

                    return personalRecipe
                }

                return recipeRepository.getById(id)
            },

            // Transmettre temporairement une recette scannée au carnet

            setPendingJournalRecipe: (recipe) => {

                set({

                    pendingJournalRecipe: recipe
                })
            },

            // Charger le catalogue

            loadRecipes: async () => {

                const version = ++requestVersion

                set({
                    status: "loading",
                    error: null,
                    lastRequest: { type: "all" }
                })

                try {

                    const recipes =
                        await recipeRepository.getAll()

                    if (version !== requestVersion) {
                        return
                    }

                    set({
                        recipes,
                        status: "success"
                    })

                } catch (error: unknown) {

                    if (version !== requestVersion) {
                        return
                    }

                    set({
                        status: "error",
                        error: getErrorMessage(error)
                    })
                }
            },

            // Charger une catégorie

            loadByCategory: async (category) => {

                const version = ++requestVersion

                set({
                    status: "loading",
                    error: null,
                    lastRequest: {
                        type: "category",
                        category
                    }
                })

                try {

                    const recipes =
                        await recipeRepository
                            .getByCategory(category)

                    if (version !== requestVersion) {
                        return
                    }

                    set({
                        recipes,
                        status: "success"
                    })

                } catch (error: unknown) {

                    if (version !== requestVersion) {
                        return
                    }

                    set({
                        status: "error",
                        error: getErrorMessage(error)
                    })
                }
            },

            // Rechercher des recettes

            searchRecipes: async (text) => {

                const version = ++requestVersion

                set({
                    status: "loading",
                    error: null,
                    lastRequest: {
                        type: "search",
                        text
                    }
                })

                try {

                    const recipes =
                        await recipeRepository.search(text)

                    if (version !== requestVersion) {
                        return
                    }

                    set({
                        recipes,
                        status: "success"
                    })

                } catch (error: unknown) {

                    if (version !== requestVersion) {
                        return
                    }

                    set({
                        status: "error",
                        error: getErrorMessage(error)
                    })
                }
            },

            // Recette du jour

            loadRandomRecipe: async () => {

                const version = ++requestVersion

                set({
                    status: "loading",
                    error: null,
                    lastRequest: {
                        type: "random"
                    }
                })

                try {

                    const recipe =
                        await recipeRepository.getRandom()

                    if (version !== requestVersion) {
                        return
                    }

                    set({
                        randomRecipe: recipe,
                        status: "success"
                    })

                } catch (error: unknown) {

                    if (version !== requestVersion) {
                        return
                    }

                    set({
                        status: "error",
                        error: getErrorMessage(error)
                    })
                }
            },

            // Charger le détail d'une recette

            loadRecipeById: async (id) => {

                const version = ++requestVersion

                set({
                    selectedRecipe: null,
                    status: "loading",
                    error: null,
                    lastRequest: {
                        type: "detail",
                        id
                    }
                })

                try {

                    const recipe =
                        await get().resolveRecipeById(id)

                    if (version !== requestVersion) {
                        return
                    }

                    set({
                        selectedRecipe: recipe,
                        status: "success"
                    })

                } catch (error: unknown) {

                    if (version !== requestVersion) {
                        return
                    }

                    set({
                        status: "error",
                        error: getErrorMessage(error)
                    })
                }
            },

            // Ajouter une recette personnelle

            addRecipe: (input) => {

                const userId = getCurrentUserId()

                const errors = validateRecipe(input)

                if (Object.keys(errors).length > 0) {

                    throw new Error(
                        "Les données de la recette sont invalides."
                    )
                }

                const newRecipe: Recipe = {

                    ...input,

                    id: `personal-${generateId()}`

                }

                set(state => ({

                    personalRecipes: {

                        ...state.personalRecipes,

                        [userId]: [

                            ...(state.personalRecipes[userId] ?? []),

                            newRecipe
                        ]
                    }
                }))

                return newRecipe
            },

            // Modifier une recette personnelle

            updateRecipe: (id, input) => {

                const userId = getCurrentUserId()

                const recipes =
                    get().personalRecipes[userId] ?? []

                const existingRecipe =
                    recipes.find(
                        recipe => recipe.id === id
                    )

                if (!existingRecipe) {
                    return false
                }

                const updatedRecipe: Recipe = {

                    ...existingRecipe,

                    ...input,

                    id
                }

                const errors =
                    validateRecipe(updatedRecipe)

                if (Object.keys(errors).length > 0) {

                    throw new Error(
                        "Les données de la recette sont invalides."
                    )
                }

                set(state => ({

                    personalRecipes: {

                        ...state.personalRecipes,

                        [userId]: recipes.map(recipe =>

                            recipe.id === id
                                ? updatedRecipe
                                : recipe
                        )
                    },

                    selectedRecipe:
                        state.selectedRecipe?.id === id
                            ? updatedRecipe
                            : state.selectedRecipe

                }))

                return true
            },

            // Supprimer une recette personnelle

            deleteRecipe: (id) => {

                const userId = getCurrentUserId()

                const recipes =
                    get().personalRecipes[userId] ?? []

                if (
                    !recipes.some(recipe => recipe.id === id)
                ) {
                    return false
                }

                set(state => ({

                    personalRecipes: {

                        ...state.personalRecipes,

                        [userId]: recipes.filter(
                            recipe => recipe.id !== id
                        )
                    },

                    selectedRecipe:
                        state.selectedRecipe?.id === id
                            ? null
                            : state.selectedRecipe

                }))

                return true
            },

            // Recettes de l'utilisateur connecté

            getPersonalRecipes: () => {

                const session =
                    useAuthStore.getState().session

                if (!session) {
                    return []
                }

                return (
                    get().personalRecipes[session.id] ?? []
                )
            },

            // Simulation des erreurs

            setSimulateErrors: (enabled) => {

                recipeRepository
                    .setSimulateErrors(enabled)

                set({
                    simulateErrors: enabled
                })
            },

            // Réessayer la dernière requête

            retry: async () => {

                const request = get().lastRequest

                if (!request) {
                    return
                }

                switch (request.type) {

                    case "all":

                        await get().loadRecipes()
                        break

                    case "category":

                        await get().loadByCategory(
                            request.category
                        )
                        break

                    case "search":

                        await get().searchRecipes(
                            request.text
                        )
                        break

                    case "random":

                        await get().loadRandomRecipe()
                        break

                    case "detail":

                        await get().loadRecipeById(
                            request.id
                        )
                        break
                }
            },

            // Effacer l'erreur

            clearError: () => {

                if (get().status !== "loading") {

                    set({
                        error: null,
                        status: "idle"
                    })
                }
            },

            // Réinitialisation lors d'un changement de compte

            resetTransientState: () => {

                requestVersion += 1

                recipeRepository.setSimulateErrors(false)

                set({
                    recipes: [],
                    selectedRecipe: null,
                    randomRecipe: null,
                    pendingJournalRecipe: null,
                    status: "idle",
                    error: null,
                    simulateErrors: false,
                    lastRequest: null
                })
            }

        }),

        {
            name: "cooknote-recipes",

            storage:
                createPersistStorage<RecipesPersistedState>(),

            partialize: (state): RecipesPersistedState => ({

                personalRecipes:
                    state.personalRecipes

            })
        }
    )
)

// Nettoyer les données temporaires au changement de session

useAuthStore.subscribe((state, previousState) => {

    if (
        state.session?.id !==
        previousState.session?.id
    ) {

        useRecipesStore
            .getState()
            .resetTransientState()
    }
})

export {
    useRecipesStore
}
