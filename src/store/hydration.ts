
import { useAuthStore } from "@/store/useAuthStore"

import { useRecipesStore } from "@/store/useRecipesStore"

import { useFavoritesStore } from "@/store/useFavoritesStore"

import { useShoppingStore } from "@/store/useShoppingStore"

import { useJournalStore } from "@/store/useJournalStore"

// Vérifier la réhydratation des stores

function areStoresHydrated(): boolean {

    return (

        useAuthStore.persist.hasHydrated() &&

        useRecipesStore.persist.hasHydrated() &&

        useFavoritesStore.persist.hasHydrated() &&

        useShoppingStore.persist.hasHydrated() &&

        useJournalStore.persist.hasHydrated()

    )
}

// Réhydrater les stores

async function hydrateStores(): Promise<void> {

    // Charger la session en premier

    if (!useAuthStore.persist.hasHydrated()) {

        await useAuthStore.persist.rehydrate()
    }

    // Charger les autres données

    await Promise.all([

        useRecipesStore.persist.hasHydrated()
            ? Promise.resolve()
            : useRecipesStore.persist.rehydrate(),

        useFavoritesStore.persist.hasHydrated()
            ? Promise.resolve()
            : useFavoritesStore.persist.rehydrate(),

        useShoppingStore.persist.hasHydrated()
            ? Promise.resolve()
            : useShoppingStore.persist.rehydrate(),

        useJournalStore.persist.hasHydrated()
            ? Promise.resolve()
            : useJournalStore.persist.rehydrate()

    ])

    if (!areStoresHydrated()) {

        throw new Error(
            "Impossible de charger les données sauvegardées."
        )
    }
}

export {
    hydrateStores,
    areStoresHydrated
}
