
type ShoppingItem = {

    id: string

    userId: string

    recipeId: string

    recipeTitle: string

    name: string

    quantity: number

    unit: string

    checked: boolean

    createdAt: string
}

type ShoppingSection = {

    title: string

    recipeId: string

    data: ShoppingItem[]
}

export type {
    ShoppingItem,
    ShoppingSection
}
