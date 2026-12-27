type RecipeSegmentValue =
    "favorites" | "personal"

type RecipeSegmentProps = {

    value: RecipeSegmentValue

    onChange: (
        value: RecipeSegmentValue
    ) => void
}

export type {
    RecipeSegmentValue,
    RecipeSegmentProps
}