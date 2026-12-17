
import { create } from "zustand"

import { persist } from "zustand/middleware"

import {
    createPersistStorage
} from "@/store/storage"

import type {
    AuthStore,
    AuthPersistedState
} from "@/types/AuthStore"

import type {
    User,
    SessionUser
} from "@/types/User"

import {
    validateRegister,
    validateLogin
} from "@/utils/validators"

import {
    generateId,
    generateSalt,
    hashPassword,
    verifyPassword
} from "@/utils/password"

// Normalisation de l'adresse email

function normalizeEmail(email: string): string {

    return email.trim().toLowerCase()
}

// Création d'une session sans données sensibles

function createSession(user: User): SessionUser {

    return {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt
    }
}

// Store Zustand

const useAuthStore = create<AuthStore>()(

    persist(

        (set, get) => ({

            // État initial

            users: [],

            session: null,

            status: "idle",

            error: null,

            // Inscription

            register: async (input) => {

                if (get().status === "loading") {
                    return false
                }

                set({
                    status: "loading",
                    error: null
                })

                try {

                    const errors =
                        validateRegister(input)

                    if (Object.keys(errors).length > 0) {

                        throw new Error(
                            "Veuillez vérifier les champs."
                        )
                    }

                    const email =
                        normalizeEmail(input.email)

                    const existingUser =
                        get().users.find(
                            user => user.email === email
                        )

                    if (existingUser) {

                        throw new Error(
                            "Cette adresse email est déjà utilisée."
                        )
                    }

                    const salt = generateSalt()

                    const passwordHash =
                        await hashPassword(
                            input.password,
                            salt
                        )

                    const newUser: User = {

                        id: generateId(),

                        name: input.name.trim(),

                        email,

                        passwordHash,

                        passwordSalt: salt,

                        createdAt:
                            new Date().toISOString()
                    }

                    set(state => ({

                        users: [
                            ...state.users,
                            newUser
                        ],

                        session:
                            createSession(newUser),

                        status: "success",

                        error: null

                    }))

                    return true

                } catch (error: unknown) {

                    set({

                        status: "error",

                        error:
                            error instanceof Error
                                ? error.message
                                : "Impossible de créer le compte."

                    })

                    return false
                }
            },

            // Connexion

            login: async (input) => {

                if (get().status === "loading") {
                    return false
                }

                set({

                    status: "loading",

                    error: null

                })

                try {

                    const errors =
                        validateLogin(input)

                    if (Object.keys(errors).length > 0) {

                        throw new Error(
                            "Identifiants incorrects."
                        )
                    }

                    const email =
                        normalizeEmail(input.email)

                    const user = get().users.find(

                        item => item.email === email

                    )

                    if (!user) {

                        throw new Error(
                            "Identifiants incorrects."
                        )
                    }

                    const isValid =
                        await verifyPassword(

                            input.password,

                            user.passwordSalt,

                            user.passwordHash

                        )

                    if (!isValid) {

                        throw new Error(
                            "Identifiants incorrects."
                        )
                    }

                    set({

                        session: createSession(user),

                        status: "success",

                        error: null

                    })

                    return true

                } catch {

                    set({

                        status: "error",

                        error:
                            "Identifiants incorrects."

                    })

                    return false
                }
            },

            // Déconnexion

            logout: () => {

                if (get().status === "loading") {
                    return
                }

                set({

                    session: null,

                    status: "idle",

                    error: null

                })
            },

            // Réinitialisation des erreurs

            clearError: () => {

                if (get().status !== "loading") {

                    set({

                        error: null,

                        status: "idle"

                    })
                }
            }
        }),

        {
            name: "cooknote-auth",

            storage:
                createPersistStorage<AuthPersistedState>(),

            partialize: (state): AuthPersistedState => ({

                users: state.users,

                session: state.session

            })
        }
    )
)

export {
    useAuthStore
}
