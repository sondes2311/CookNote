import type {
    ImageSourcePropType
} from "react-native"
import type {
    Category
} from "@/types/Recipe"
const recipeImages: Record<
    string,
    ImageSourcePropType
> = {

    "pates-thon.jpg":
        require("../../assets/images/pates-thon.jpg"),

    "salade-tunisienne.jpg":
        require("../../assets/images/salade-tunisienne.jpg"),

    "salade-riz.jpg":
        require("../../assets/images/salade-riz.jpg"),

    "soupe-legumes.jpg":
        require("../../assets/images/soupe-legumes.jpg"),

    "salade-carottes.jpg":
        require("../../assets/images/salade-carottes.jpg"),

    "ojja-oeufs.jpg":
        require("../../assets/images/ojja-oeufs.jpg"),

    "riz-poulet.jpg":
        require("../../assets/images/riz-poulet.jpg"),

    "couscous-legumes.jpg":
        require("../../assets/images/couscous-legumes.jpg"),

    "gateau-chocolat.jpg":
        require("../../assets/images/gateau-chocolat.jpg"),

    "crepes.jpg":
        require("../../assets/images/crepes.jpg"),

    "riz-lait.jpg":
        require("../../assets/images/riz-lait.jpg"),

    "salade-fruits.jpg":
        require("../../assets/images/salade-fruits.jpg"),

    "pancakes.jpg":
        require("../../assets/images/pancakes.jpg"),

    "omelette-fromage.jpg":
        require("../../assets/images/omelette-fromage.jpg"),

    "porridge-banane.jpg":
        require("../../assets/images/porridge-banane.jpg"),

    "pain-perdu.jpg":
        require("../../assets/images/pain-perdu.jpg"),

    "sandwich-thon.jpg":
        require("../../assets/images/sandwich-thon.jpg"),

    "popcorn.jpg":
        require("../../assets/images/popcorn.jpg"),

    "smoothie-banane.jpg":
        require("../../assets/images/smoothie-banane.jpg"),

    "bruschetta.jpg":
        require("../../assets/images/bruschetta.jpg"),    "brik-thon.jpg":
        require("../../assets/images/brik-thon.jpg"),

    "salade-mechouia.jpg":
        require("../../assets/images/salade-mechouia.jpg"),

    "soupe-lentilles.jpg":
        require("../../assets/images/soupe-lentilles.jpg"),

    "salade-grecque.jpg":
        require("../../assets/images/salade-grecque.jpg"),

    "spaghetti-poulet.jpg":
        require("../../assets/images/spaghetti-poulet.jpg"),

    "lablabi.jpg":
        require("../../assets/images/lablabi.jpg"),

    "lasagnes-viande.jpg":
        require("../../assets/images/lasagnes-viande.jpg"),

    "poulet-roti-pommes-de-terre.jpg":
        require("../../assets/images/poulet-roti-pommes-de-terre.jpg"),

    "tiramisu.jpg":
        require("../../assets/images/tiramisu.jpg"),

    "mousse-chocolat.jpg":
        require("../../assets/images/mousse-chocolat.jpg"),

    "tarte-pommes.jpg":
        require("../../assets/images/tarte-pommes.jpg"),

    "cheesecake-fraises.jpg":
        require("../../assets/images/cheesecake-fraises.jpg"),

    "toast-avocat.jpg":
        require("../../assets/images/toast-avocat.jpg"),

    "oeufs-brouilles.jpg":
        require("../../assets/images/oeufs-brouilles.jpg"),

    "gaufres.jpg":
        require("../../assets/images/gaufres.jpg"),

    "granola-yaourt.jpg":
        require("../../assets/images/granola-yaourt.jpg"),

    "cookies-chocolat.jpg":
        require("../../assets/images/cookies-chocolat.jpg"),

    "muffins-banane.jpg":
        require("../../assets/images/muffins-banane.jpg"),

    "barres-cereales.jpg":
        require("../../assets/images/barres-cereales.jpg"),

    "wrap-poulet.jpg":
        require("../../assets/images/wrap-poulet.jpg"),"couscous-agneau.jpg":
    require("../../assets/images/couscous-agneau.jpg"),

"baklawa.jpg":
    require("../../assets/images/baklawa.jpg"),

"makroudh.jpg":
    require("../../assets/images/makroudh.jpg"),

"croissants.jpg":
    require("../../assets/images/croissants.jpg"),

"raviolis.jpg":
    require("../../assets/images/raviolis.jpg"),
}

function getRecipeImage(
    image: string
): ImageSourcePropType | undefined {

    if (image.startsWith("file://")) {

        return {
            uri: image
        }
    }

    return recipeImages[image]
}
const categoryImages: Record<Category, string> = {

    entree: "salade-tunisienne.jpg",

    plat: "couscous-legumes.jpg",

    dessert: "gateau-chocolat.jpg",

    "petit-dejeuner": "pancakes.jpg",

    collation: "sandwich-thon.jpg"
}

function getCategoryImage(
    category: Category
): ImageSourcePropType | undefined {

    return getRecipeImage(
        categoryImages[category]
    )
}const categoryPhotoGroups: Record<Category, string[]> = {

    entree: [
        "salade-tunisienne.jpg",
        "soupe-legumes.jpg",
        "salade-riz.jpg"
    ],

    plat: [
        "couscous-legumes.jpg",
        "ojja-oeufs.jpg",
        "pates-thon.jpg"
    ],

    dessert: [
        "gateau-chocolat.jpg",
        "crepes.jpg",
        "riz-lait.jpg"
    ],

    "petit-dejeuner": [
        "pancakes.jpg",
        "omelette-fromage.jpg",
        "porridge-banane.jpg"
    ],

    collation: [
        "sandwich-thon.jpg",
        "popcorn.jpg",
        "smoothie-banane.jpg"
    ]
}

function getCategoryImages(
    category: Category
): ImageSourcePropType[] {

    return categoryPhotoGroups[category]

        .map(image => getRecipeImage(image))

        .filter(
            (source): source is ImageSourcePropType =>
                source !== undefined
        )
}
export {

    getRecipeImage,

    getCategoryImage,

    getCategoryImages
}