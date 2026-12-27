import type {
    Category,
    Difficulty
} from "@/types/Recipe"
type RecipeFormProps = {

    form: RecipeFormData

    isEditing: boolean

    onChange: (
        form: RecipeFormData
    ) => void

    onSubmit: () => void

    onCancel: () => void
}
type IngredientForm = {

    id: string

    name: string

    quantity: string

    unit: string
}

type StepForm = {

    id: string

    description: string
}

type RecipeFormData = {

    title: string

    category: Category

    difficulty: Difficulty

    durationMin: string

    servings: string

    image: string

    ingredients: IngredientForm[]

    steps: StepForm[]
}
type IngredientFieldsProps = {

    ingredients: IngredientForm[]

    onChange: (
        ingredients: IngredientForm[]
    ) => void
}

type StepFieldsProps = {

    steps: StepForm[]

    onChange: (
        steps: StepForm[]
    ) => void
}
export type {
    IngredientForm,
    StepForm,
    RecipeFormData,
    IngredientFieldsProps,
    StepFieldsProps,
    RecipeFormProps
}