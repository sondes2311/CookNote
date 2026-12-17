
type Difficulty = "facile" | "moyen" | "difficile"

type Category =
    | "entree"
    | "plat"
    | "dessert"
    | "petit-dejeuner"
    | "collation"

type Ingredient = {
    name: string
    quantity: number
    unit: string
}

type Recipe = {
    id: string
    title: string
    category: Category
    difficulty: Difficulty
    durationMin: number
    servings: number
    image: string
    ingredients: Ingredient[]
    steps: string[]
}

type RecipeInput = Omit<Recipe, "id">

export type {
    Difficulty,
    Category,
    Ingredient,
    Recipe,
    RecipeInput
}
