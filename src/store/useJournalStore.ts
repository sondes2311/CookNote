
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
    validateRating
} from "@/utils/validators"

import type {
    JournalEntry,
    JournalEntryInput
} from "@/types/JournalEntry"

import type {
    JournalStore,
    JournalPersistedState
} from "@/types/JournalStore"

// Récupérer l'utilisateur connecté

function getCurrentUserId(): string | null {

    const session =
        useAuthStore.getState().session

    return session?.id ?? null
}

// Validation d'une entrée du carnet

function validateJournalEntry(
    input: JournalEntryInput
): void {

    if (!input.recipeId.trim()) {

        throw new Error(
            "Veuillez sélectionner une recette."
        )
    }

    if (!input.recipeTitle.trim()) {

        throw new Error(
            "Le titre de la recette est obligatoire."
        )
    }

    if (!input.photoUri.trim()) {

        throw new Error(
            "Veuillez ajouter une photo."
        )
    }

    if (
        !input.date.trim() ||
        Number.isNaN(Date.parse(input.date))
    ) {

        throw new Error(
            "La date est invalide."
        )
    }

    if (!validateRating(input.rating)) {

        throw new Error(
            "La note doit être comprise entre 1 et 5."
        )
    }
}

// Calculer la note moyenne

function calculateAverageRating(
    entries: JournalEntry[]
): number {

    if (entries.length === 0) {
        return 0
    }

    const total = entries.reduce(
        (sum, entry) => sum + entry.rating,
        0
    )

    return total / entries.length
}

// Store Zustand

const useJournalStore = create<JournalStore>()(

    persist(

        (set, get) => ({

            // État initial

            entries: {},

            // Ajouter une entrée

            addEntry: (input) => {

                const userId = getCurrentUserId()

                if (!userId) {

                    throw new Error(
                        "Vous devez être connecté."
                    )
                }

                validateJournalEntry(input)

                const newEntry: JournalEntry = {

                    ...input,

                    id: generateId(),

                    userId,

                    comment: input.comment.trim(),

                    createdAt:
                        new Date().toISOString()
                }

                set(state => ({

                    entries: {

                        ...state.entries,

                        [userId]: [

                            newEntry,

                            ...(state.entries[userId] ?? [])

                        ]
                    }
                }))

                return newEntry
            },

            // Modifier une entrée

            updateEntry: (id, input) => {

                const userId = getCurrentUserId()

                if (!userId) {
                    return false
                }

                const entries =
                    get().entries[userId] ?? []

                const existingEntry =
                    entries.find(
                        entry => entry.id === id
                    )

                if (!existingEntry) {
                    return false
                }

                const updatedEntry: JournalEntry = {

                    ...existingEntry,

                    ...input,

                    id: existingEntry.id,

                    userId,

                    createdAt:
                        existingEntry.createdAt,

                    updatedAt:
                        new Date().toISOString()
                }

                updatedEntry.comment =
                    updatedEntry.comment.trim()

                validateJournalEntry(updatedEntry)

                set(state => ({

                    entries: {

                        ...state.entries,

                        [userId]: entries.map(entry =>

                            entry.id === id
                                ? updatedEntry
                                : entry
                        )
                    }
                }))

                return true
            },

            // Supprimer une entrée

            deleteEntry: (id) => {

                const userId = getCurrentUserId()

                if (!userId) {
                    return false
                }

                const entries =
                    get().entries[userId] ?? []

                if (
                    !entries.some(
                        entry => entry.id === id
                    )
                ) {
                    return false
                }

                set(state => ({

                    entries: {

                        ...state.entries,

                        [userId]: entries.filter(

                            entry => entry.id !== id

                        )
                    }
                }))

                return true
            },

            // Récupérer le carnet de l'utilisateur

            getEntries: () => {

                const userId = getCurrentUserId()

                if (!userId) {
                    return []
                }

                return get().entries[userId] ?? []
            },

            // Récupérer une entrée précise

            getEntryById: (id) => {

                return get()
                    .getEntries()
                    .find(entry => entry.id === id)
            },

            // Calculer la note moyenne

            getAverageRating: () => {

                return calculateAverageRating(
                    get().getEntries()
                )
            },

            // Nombre de recettes cuisinées

            getCookedCount: () => {

                return get().getEntries().length
            }
        }),

        {
            name: "cooknote-journal",

            storage:
                createPersistStorage<JournalPersistedState>(),

            partialize: (state): JournalPersistedState => ({

                entries: state.entries

            })
        }
    )
)

export {
    useJournalStore,
    calculateAverageRating
}
