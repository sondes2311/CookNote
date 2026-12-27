import RNFS from "react-native-fs"

import {
    pick,
    keepLocalCopy,
    saveDocuments,
    errorCodes,
    isErrorWithCode
} from "@react-native-documents/picker"

import type { Recipe, RecipeInput } from "@/types/Recipe"
import { isObject, isRecipe } from "@/utils/guards"
import { validateRecipe } from "@/utils/validators"
import { generateId } from "@/utils/password"

const MAX_FILE_SIZE = 20 * 1024 * 1024
const MAX_PHOTO_SIZE = 6 * 1024 * 1024
const photoDirectory = `${RNFS.DocumentDirectoryPath}/cooknote-photos`

function toPath(uri: string): string {
    return decodeURIComponent(uri.replace(/^file:\/\//, ""))
}

function isCancelled(error: unknown): boolean {
    return isErrorWithCode(error) &&
        error.code === errorCodes.OPERATION_CANCELED
}

async function removeTemporaryFile(path: string): Promise<void> {
    try {
        if (await RNFS.exists(path)) {
            await RNFS.unlink(path)
        }
    } catch {
        // Le cache pourra être nettoyé par le système.
    }
}

function portableRecipe(recipe: Recipe): Recipe {
    return {
        id: recipe.id,
        title: recipe.title,
        category: recipe.category,
        difficulty: recipe.difficulty,
        durationMin: recipe.durationMin,
        servings: recipe.servings,
        image: recipe.image,
        ingredients: recipe.ingredients.map(ingredient => ({
            name: ingredient.name,
            quantity: ingredient.quantity,
            unit: ingredient.unit
        })),
        steps: [...recipe.steps]
    }
}

function isAssetName(image: string): boolean {
    return /^[a-z0-9_-]+\.(jpg|jpeg|png|webp)$/i.test(image)
}

function photoExtension(base64: string): string | null {
    if (base64.startsWith("/9j/")) {
        return "jpg"
    }
    if (base64.startsWith("iVBORw0KGgo")) {
        return "png"
    }
    if (base64.startsWith("UklGR") &&
        base64.slice(12, 16) === "RUJQ") {
        return "webp"
    }
    return null
}

function decodePhoto(image: string): { base64: string; extension: string } | null {
    if (!image.startsWith("data:")) {
        return null
    }

    const match = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(image)
    const base64 = match?.[2]

    if (!base64 || base64.length % 4 !== 0 ||
        base64.length > Math.ceil(MAX_PHOTO_SIZE / 3) * 4) {
        throw new Error("Photo intégrée invalide ou trop volumineuse.")
    }

    const extension = photoExtension(base64)
    const mime = extension === "jpg" ? "jpeg" : extension

    if (!extension || match?.[1] !== mime) {
        throw new Error("Format de photo non reconnu.")
    }

    return { base64, extension }
}

async function exportImage(image: string): Promise<string> {
    if (isAssetName(image)) {
        return image
    }

    if (!image.startsWith("file://")) {
        return "default.jpg"
    }

    const path = toPath(image)
    const prefix = `${photoDirectory}/`
    const name = path.slice(prefix.length)

    if (!path.startsWith(prefix) || !isAssetName(name)) {
        throw new Error("La photo ne se trouve pas dans le dossier CookNote.")
    }

    if (!(await RNFS.exists(path))) {
        throw new Error("Une photo est introuvable sur le téléphone.")
    }

    const stat = await RNFS.stat(path)

    if (Number(stat.size) > MAX_PHOTO_SIZE) {
        throw new Error("Une photo dépasse la limite de 6 Mo.")
    }

    const base64 = await RNFS.readFile(path, "base64")
    const extension = photoExtension(base64)

    if (!extension) {
        throw new Error("Format de photo non pris en charge.")
    }

    return `data:image/${extension === "jpg" ? "jpeg" : extension};base64,${base64}`
}

async function exportFile(
    recipes: Recipe[],
    beforeSave: () => void
): Promise<boolean> {
    if (recipes.length > 200) {
        throw new Error("Le fichier peut contenir au maximum 200 recettes.")
    }

    const fileName = `cooknote-recettes-${Date.now()}.json`
    const path = `${RNFS.CachesDirectoryPath}/${fileName}`

    try {
        const data: Recipe[] = []

        for (const recipe of recipes) {
            data.push({
                ...portableRecipe(recipe),
                image: await exportImage(recipe.image)
            })
        }

        await RNFS.writeFile(path, JSON.stringify({
            format: "cooknote-recipes",
            version: 1,
            recipes: data
        }, null, 2), "utf8")

        if (Number((await RNFS.stat(path)).size) > MAX_FILE_SIZE) {
            throw new Error("Le fichier dépasse la limite de 20 Mo.")
        }

        beforeSave()

        const result = await saveDocuments({
            sourceUris: [encodeURI(`file://${path}`)],
            copy: true,
            fileName,
            mimeType: "application/json"
        })

        if (!result[0] || result[0].error) {
            throw new Error(result[0]?.error ?? "Impossible d'enregistrer le fichier.")
        }

        return true
    } catch (error: unknown) {
        if (isCancelled(error)) {
            return false
        }
        throw error
    } finally {
        await removeTemporaryFile(path)
    }
}

function parseRecipes(text: string): Recipe[] {
    let data: unknown

    try {
        data = JSON.parse(text.replace(/^\uFEFF/, ""))
    } catch {
        throw new Error("Le document n'est pas un fichier JSON valide.")
    }

    const values: unknown = Array.isArray(data)
        ? data
        : isObject(data) && data.format === "cooknote-recipes" && data.version === 1
            ? data.recipes
            : null

    if (!Array.isArray(values) || values.length === 0 || values.length > 200) {
        throw new Error("Le fichier doit contenir entre 1 et 200 recettes.")
    }

    const recipes: Recipe[] = []

    for (const value of values) {
        if (!isRecipe(value) ||
            Object.keys(validateRecipe(value)).length > 0) {
            throw new Error("Une recette du fichier contient des données invalides.")
        }

        const photo = decodePhoto(value.image)

        // Ne jamais utiliser un chemin externe fourni dans un fichier importé.
        recipes.push({
            ...portableRecipe(value),
            image: photo || isAssetName(value.image)
                ? value.image
                : "default.jpg"
        })
    }

    return recipes
}

async function importFile(): Promise<Recipe[] | null> {
    let localPath: string | null = null

    try {
        const [file] = await pick({ allowMultiSelection: false })

        if (!file) {
            return null
        }

        if (typeof file.size === "number" && file.size > MAX_FILE_SIZE) {
            throw new Error("Le fichier dépasse la limite de 20 Mo.")
        }

        const [copy] = await keepLocalCopy({
            files: [{
                uri: file.uri,
                fileName: `cooknote-import-${generateId()}.json`
            }],
            destination: "cachesDirectory"
        })

        if (!copy || copy.status !== "success") {
            throw new Error("Impossible de lire le document.")
        }

        localPath = toPath(copy.localUri)

        if (Number((await RNFS.stat(localPath)).size) > MAX_FILE_SIZE) {
            throw new Error("Le fichier dépasse la limite de 20 Mo.")
        }

        return parseRecipes(await RNFS.readFile(localPath, "utf8"))
    } catch (error: unknown) {
        if (isCancelled(error)) {
            return null
        }
        throw error
    } finally {
        if (localPath) {
            await removeTemporaryFile(localPath)
        }
    }
}

async function prepareRecipe(recipe: Recipe): Promise<RecipeInput> {
    const photo = decodePhoto(recipe.image)
    let image = recipe.image

    if (photo) {
        await RNFS.mkdir(photoDirectory)
        const path = `${photoDirectory}/${generateId()}.${photo.extension}`
        await RNFS.writeFile(path, photo.base64, "base64")
        image = `file://${path}`
    }

    return {
        title: recipe.title,
        category: recipe.category,
        difficulty: recipe.difficulty,
        durationMin: recipe.durationMin,
        servings: recipe.servings,
        image,
        ingredients: recipe.ingredients,
        steps: recipe.steps
    }
}

export const recipeTransferRepository = {
    exportFile,
    importFile,
    prepareRecipe
}
