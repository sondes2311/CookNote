
import type {
    RegisterInput,
    LoginInput
} from "@/types/User"

import type {
    RecipeInput,
    Ingredient
} from "@/types/Recipe"

import {
    isCategory,
    isDifficulty,
    isPositiveNumber,
    isNonEmptyString
} from "@/utils/guards"

// Types des erreurs

type ValidationErrors<T> = Partial<
    Record<keyof T, string>
>

// Validation du nom

function validateName(
    name: string
): string | undefined {

    if (!name.trim()) {
        return "Le nom est obligatoire."
    }

    return undefined
}

// Validation de l'email

function validateEmail(
    email: string
): string | undefined {

    if (!email.trim()) {
        return "L'adresse email est obligatoire."
    }

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(email.trim())) {
        return "L'adresse email est invalide."
    }

    return undefined
}

// Validation du mot de passe

function validatePassword(
    password: string
): string | undefined {

    if (!password) {
        return "Le mot de passe est obligatoire."
    }

    if (password.length < 8) {
        return "Minimum 8 caractères."
    }

    return undefined
}

// Confirmation du mot de passe

function validateConfirmPassword(
    password: string,
    confirmPassword: string
): string | undefined {

    if (!confirmPassword) {
        return "Veuillez confirmer le mot de passe."
    }

    if (password !== confirmPassword) {
        return "Les mots de passe ne correspondent pas."
    }

    return undefined
}

// Validation du formulaire d'inscription

function validateRegister(
    input: RegisterInput
): ValidationErrors<RegisterInput> {

    const errors: ValidationErrors<RegisterInput> = {}

    const nameError = validateName(input.name)

    const emailError = validateEmail(input.email)

    const passwordError =
        validatePassword(input.password)

    const confirmError =
        validateConfirmPassword(
            input.password,
            input.confirmPassword
        )

    if (nameError) {
        errors.name = nameError
    }

    if (emailError) {
        errors.email = emailError
    }

    if (passwordError) {
        errors.password = passwordError
    }

    if (confirmError) {
        errors.confirmPassword = confirmError
    }

    return errors
}

// Validation du formulaire de connexion

function validateLogin(
    input: LoginInput
): ValidationErrors<LoginInput> {

    const errors: ValidationErrors<LoginInput> = {}

    const emailError = validateEmail(input.email)

    if (emailError) {
        errors.email = emailError
    }

    if (!input.password) {
        errors.password =
            "Le mot de passe est obligatoire."
    }

    return errors
}

// Validation des ingrédients

function validateIngredient(
    ingredient: Ingredient
): boolean {

    return (
        isNonEmptyString(ingredient.name) &&
        isPositiveNumber(ingredient.quantity) &&
        isNonEmptyString(ingredient.unit)
    )
}

// Validation du formulaire de recette

function validateRecipe(
    input: RecipeInput
): ValidationErrors<RecipeInput> {

    const errors: ValidationErrors<RecipeInput> = {}

    if (!input.title.trim()) {
        errors.title = "Le titre est obligatoire."
    }

    if (!isCategory(input.category)) {
        errors.category = "Catégorie invalide."
    }

    if (!isDifficulty(input.difficulty)) {
        errors.difficulty = "Difficulté invalide."
    }

    if (!isPositiveNumber(input.durationMin)) {
        errors.durationMin =
            "La durée doit être supérieure à zéro."
    }

    if (
        !Number.isInteger(input.servings) ||
        input.servings < 1 ||
        input.servings > 8
    ) {
        errors.servings =
            "Choisissez entre 1 et 8 personnes."
    }

    if (input.ingredients.length === 0) {
        errors.ingredients =
            "Ajoutez au moins un ingrédient."
    } else if (
        !input.ingredients.every(validateIngredient)
    ) {
        errors.ingredients =
            "Vérifiez les noms, quantités et unités."
    }

    if (input.steps.length === 0) {
        errors.steps =
            "Ajoutez au moins une étape."
    } else if (
        !input.steps.every(isNonEmptyString)
    ) {
        errors.steps =
            "Les étapes ne doivent pas être vides."
    }

    if (!input.image.trim()) {
        errors.image =
            "Veuillez ajouter une photo."
    }

    return errors
}

// Validation de la note du carnet

function validateRating(rating: number): boolean {

    return (
        Number.isInteger(rating) &&
        rating >= 1 &&
        rating <= 5
    )
}

// Vérifier l'absence d'erreurs

function isFormValid<T extends object>(
    errors: ValidationErrors<T>
): boolean {

    return Object.keys(errors).length === 0
}

export type {
    ValidationErrors
}

export {
    validateName,
    validateEmail,
    validatePassword,
    validateConfirmPassword,
    validateRegister,
    validateLogin,
    validateIngredient,
    validateRecipe,
    validateRating,
    isFormValid
}
