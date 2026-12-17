
import type { ReactElement } from "react"

import type { Category } from "@/types/Recipe"

type CategoryItem = {

    id: Category

    title: string

    emoji: string

    lightColor: string

    darkColor: string
}

type CategoryCardProps = {

    category: CategoryItem

    onPress: (category: Category) => void
}

type CategoryGridProps = {

    onCategoryPress: (category: Category) => void

    header?: ReactElement
}

export type {
    CategoryItem,
    CategoryCardProps,
    CategoryGridProps
}
