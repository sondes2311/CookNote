
import type {
    CategoryItem
} from "@/types/CategoryCard"

const categories: CategoryItem[] = [

    {
        id: "entree",
        title: "Entrées",
        emoji: "🥗",
        lightColor: "#E5F1DE",
        darkColor: "#263D2C"
    },

    {
        id: "plat",
        title: "Plats principaux",
        emoji: "🍝",
        lightColor: "#FCE5CA",
        darkColor: "#493625"
    },

    {
        id: "dessert",
        title: "Desserts",
        emoji: "🍰",
        lightColor: "#F9DFE5",
        darkColor: "#493039"
    },

    {
        id: "petit-dejeuner",
        title: "Petit-déjeuner",
        emoji: "🥐",
        lightColor: "#F5EACB",
        darkColor: "#443D27"
    },

    {
        id: "collation",
        title: "Collations",
        emoji: "🍎",
        lightColor: "#E1EDE0",
        darkColor: "#293D35"
    }
]

export {
    categories
}
