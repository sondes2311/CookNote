
import { create } from "zustand"

import { persist } from "zustand/middleware"

import {
    createPersistStorage
} from "@/store/storage"

import {
    useAuthStore
} from "@/store/useAuthStore"

import {
    generateId
} from "@/utils/password"

import {
    scaleIngredients
} from "@/utils/scaleQuantity"

import type {
    ShoppingItem,
    ShoppingSection
} from "@/types/ShoppingItem"

import type {
    ShoppingStore,
    ShoppingPersistedState
} from "@/types/ShoppingStore"

// Récupérer l'utilisateur connecté

function getCurrentUserId(): string | null {

    const session =
        useAuthStore.getState().session

    return session?.id ?? null
}

// Regrouper les ingrédients par recette

function groupShoppingItems(
    items: ShoppingItem[]
): ShoppingSection[] {

    const sections =
        new Map<string, ShoppingSection>()

    for (const item of items) {

        const section =
            sections.get(item.recipeId)

        if (section) {

            section.data.push(item)

        } else {

            sections.set(item.recipeId, {

                title: item.recipeTitle,

                recipeId: item.recipeId,

                data: [item]

            })
        }
    }

    return Array.from(sections.values())
}

// Store Zustand

const useShoppingStore = create<ShoppingStore>()(

    persist(

        (set, get) => ({

            // État initial

            items: {},

            // Ajouter les ingrédients d'une recette

            addRecipeIngredients: (
                recipe,
                targetServings
            ) => {

                const userId = getCurrentUserId()

                if (!userId) {
                    return
                }

                const ingredients =
                    scaleIngredients(

                        recipe.ingredients,

                        recipe.servings,

                        targetServings
                    )

                const newItems: ShoppingItem[] =
                    ingredients.map(ingredient => ({

                        id: generateId(),

                        userId,

                        recipeId: recipe.id,

                        recipeTitle: recipe.title,

                        name: ingredient.name,

                        quantity: ingredient.quantity,

                        unit: ingredient.unit,

                        checked: false,

                        createdAt:
                            new Date().toISOString()
                    }))

                set(state => ({

                    items: {

                        ...state.items,

                        [userId]: [

                            ...(state.items[userId] ?? []),

                            ...newItems
                        ]
                    }
                }))
            },

            // Cocher ou décocher un ingrédient

            toggleItem: (itemId) => {

                const userId = getCurrentUserId()

                if (!userId) {
                    return
                }

                set(state => ({

                    items: {

                        ...state.items,

                        [userId]: (
                            state.items[userId] ?? []
                        ).map(item =>

                            item.id === itemId
                                ? {
                                    ...item,
                                    checked: !item.checked
                                }
                                : item
                        )
                    }
                }))
            },

            // Supprimer un ingrédient

            removeItem: (itemId) => {

                const userId = getCurrentUserId()

                if (!userId) {
                    return
                }

                set(state => ({

                    items: {

                        ...state.items,

                        [userId]: (
                            state.items[userId] ?? []
                        ).filter(

                            item => item.id !== itemId

                        )
                    }
                }))
            },

            // Supprimer les ingrédients achetés

            removeChecked: () => {

                const userId = getCurrentUserId()

                if (!userId) {
                    return
                }

                set(state => ({

                    items: {

                        ...state.items,

                        [userId]: (
                            state.items[userId] ?? []
                        ).filter(

                            item => !item.checked

                        )
                    }
                }))
            },

            // Vider la liste de courses

            clearShoppingList: () => {

                const userId = getCurrentUserId()

                if (!userId) {
                    return
                }

                set(state => ({

                    items: {

                        ...state.items,

                        [userId]: []

                    }
                }))
            },

            // Récupérer les courses de l'utilisateur

            getItems: () => {

                const userId = getCurrentUserId()

                if (!userId) {
                    return []
                }

                return get().items[userId] ?? []
            },

            // Regrouper les courses par recette

            getSections: () => {

                return groupShoppingItems(
                    get().getItems()
                )
            },

            // Nombre d'ingrédients non cochés

            getUncheckedCount: () => {

                return get()
                    .getItems()
                    .filter(item => !item.checked)
                    .length
            }
        }),

        {
            name: "cooknote-shopping",

            storage:
                createPersistStorage<ShoppingPersistedState>(),

            partialize: (state): ShoppingPersistedState => ({

                items: state.items

            })
        }
    )
)

export {
    useShoppingStore,
    groupShoppingItems
}
