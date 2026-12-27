type RecipeSegmentValue =
    "favorites" | "personal"

type RecipeSegmentProps = {

    value: RecipeSegmentValue

    onChange: (
        value: RecipeSegmentValue
    ) => void

    favoritesCount: number

    personalCount: number
}

export type {
    RecipeSegmentValue,
    RecipeSegmentProps
}