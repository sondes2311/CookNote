import type {
    ShoppingItem
} from "@/types/ShoppingItem"

type ShoppingItemRowProps = {

    item: ShoppingItem

    onToggle: (
        itemId: string
    ) => void

    onRemove: (
        itemId: string
    ) => void
}

export type {
    ShoppingItemRowProps
}