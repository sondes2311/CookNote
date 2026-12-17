
import { createMMKV } from "react-native-mmkv"

import {
    createJSONStorage
} from "zustand/middleware"

import type {
    StateStorage
} from "zustand/middleware"

// Instance MMKV de CookNote

const storage = createMMKV({
    id: "cooknote-storage"
})

// Adaptateur MMKV pour Zustand

const mmkvStorage: StateStorage = {

    setItem: (name, value) => {

        storage.set(name, value)

    },

    getItem: (name) => {

        return storage.getString(name) ?? null

    },

    removeItem: (name) => {

        storage.remove(name)

    }
}

// Stockage JSON générique pour persist

function createPersistStorage<T>() {

    return createJSONStorage<T>(
        () => mmkvStorage
    )

}

export {
    storage,
    mmkvStorage,
    createPersistStorage
}
