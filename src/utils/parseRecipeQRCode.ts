function parseRecipeQRCode(
    value: string
): string | null {

    const normalized =
        value.trim()

    const prefix =
        "cooknote://recipe/"

    const recipeId =

        normalized.startsWith(prefix)

            ? normalized.slice(prefix.length)

            : normalized

    if (
        !/^[a-zA-Z0-9_-]{1,128}$/.test(recipeId)
    ) {

        return null
    }

    return recipeId
}

export {
    parseRecipeQRCode
}