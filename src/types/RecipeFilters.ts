
import type {
    Difficulty
} from "@/types/Recipe"

type DifficultyFilter =
    Difficulty | "all"

type DurationFilter =
    15 | 30 | 60 | null

type RecipeFilters = {

    difficulty: DifficultyFilter

    maxDuration: DurationFilter
}

type FilterChipProps = {

    label: string

    selected: boolean

    onPress: () => void
}

type RecipeFiltersProps = {

    filters: RecipeFilters

    onDifficultyChange: (
        difficulty: DifficultyFilter
    ) => void

    onDurationChange: (
        duration: DurationFilter
    ) => void

    onReset: () => void
}

export type {
    DifficultyFilter,
    DurationFilter,
    RecipeFilters,
    FilterChipProps,
    RecipeFiltersProps
}
