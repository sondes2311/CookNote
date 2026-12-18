import type {
    ShoppingItem
} from "@/types/ShoppingItem"

type MergedShoppingItem = ShoppingItem & {

    sourceIds: string[]
}

function normalize(value: string): string {

    return value
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ")
}

function mergeShoppingItems(
    items: ShoppingItem[]
): MergedShoppingItem[] {

    const groups =
        new Map<string, MergedShoppingItem>()

    for (const item of items) {

        const key = JSON.stringify([

            item.userId,

            normalize(item.name),

            normalize(item.unit),

            item.checked
        ])

        const group = groups.get(key)

        if (group) {

            group.quantity += item.quantity

            group.sourceIds.push(item.id)

        } else {

            groups.set(key, {

                ...item,

                recipeId: item.checked
                    ? "merged-checked"
                    : "merged-unchecked",

                recipeTitle: item.checked
                    ? "Achetés"
                    : "À acheter",

                sourceIds: [item.id]
            })
        }
    }

    return Array.from(groups.values())

        .sort((a, b) =>
            Number(a.checked) - Number(b.checked) ||
            a.name.localeCompare(b.name)
        )

        .map(item => ({

            ...item,

            quantity: Number(
                item.quantity.toFixed(2)
            )
        }))
}

export {
    mergeShoppingItems
}

export type {
    MergedShoppingItem
}