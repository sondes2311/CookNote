
import type {
    Recipe,
    Category
} from "@/types/Recipe"

import { isRecipe } from "@/utils/guards"

import {
    RecipeNotFoundError
} from "@/repositories/RecipeNotFoundError"

import {
    SimulatedError
} from "@/repositories/SimulatedError"

import rawRecipes from "../../assets/data/recipes.json"

// Configuration de la simulation

let simulateErrors = false
let requestCount = 0

function setSimulateErrors(enabled: boolean): void {
    simulateErrors = enabled
    requestCount = 0
}

function getSimulateErrors(): boolean {
    return simulateErrors
}

// Validation du catalogue JSON

function loadCatalog(): Recipe[] {
    const data: unknown = rawRecipes

    if (!Array.isArray(data)) {
        throw new Error(
            "Le catalogue doit être un tableau de recettes."
        )
    }

    const recipes: Recipe[] = []

    for (const value of data) {
        if (!isRecipe(value)) {
            throw new Error(
                "Une recette du catalogue est invalide."
            )
        }

        recipes.push(value)
    }

    return recipes
}

// Délai simulé entre 300 et 800 ms

function delay(): Promise<void> {
    const duration =
        Math.floor(Math.random() * 501) + 300

    return new Promise(resolve => {
        setTimeout(resolve, duration)
    })
}

// Simulation d'une erreur sur trois

async function simulateRequest(): Promise<void> {
    let shouldFail = false

    if (simulateErrors) {
        requestCount += 1

        shouldFail = requestCount % 3 === 0
    }

    await delay()

    if (shouldFail) {
        throw new SimulatedError()
    }
}

// Normalisation du texte

function normalizeText(text: string): string {
    return text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()
}

// Récupérer toutes les recettes

async function getAll(): Promise<Recipe[]> {
    await simulateRequest()

    return loadCatalog()
}

// Récupérer une recette par identifiant

async function getById(id: string): Promise<Recipe> {
    await simulateRequest()

    const recipe = loadCatalog().find(
        item => item.id === id
    )

    if (!recipe) {
        throw new RecipeNotFoundError(id)
    }

    return recipe
}

// Récupérer les recettes d'une catégorie

async function getByCategory(
    category: Category
): Promise<Recipe[]> {
    await simulateRequest()

    return loadCatalog().filter(
        recipe => recipe.category === category
    )
}

// Rechercher par titre ou ingrédient

async function search(
    text: string
): Promise<Recipe[]> {
    await simulateRequest()

    const query = normalizeText(text)

    return loadCatalog().filter(recipe => {
        const titleMatches = normalizeText(
            recipe.title
        ).includes(query)

        const ingredientMatches =
            recipe.ingredients.some(ingredient =>
                normalizeText(
                    ingredient.name
                ).includes(query)
            )

        return titleMatches || ingredientMatches
    })
}

// Récupérer une recette aléatoire

async function getRandom(): Promise<Recipe> {
    await simulateRequest()

    const recipes = loadCatalog()

    const index = Math.floor(
        Math.random() * recipes.length
    )

    const recipe = recipes[index]

    if (!recipe) {
        throw new Error(
            "Aucune recette disponible."
        )
    }

    return recipe
}

// Repository

const recipeRepository = {
    getAll,
    getById,
    getByCategory,
    search,
    getRandom,
    setSimulateErrors,
    getSimulateErrors
}

export {
    recipeRepository
}
