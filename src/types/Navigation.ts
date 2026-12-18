
import type {
    NavigatorScreenParams
} from "@react-navigation/native"

import type {
    Category
} from "@/types/Recipe"

// Navigation publique

type AuthStackParamList = {

    Login: undefined

    Register: undefined
}

// Stack Découvrir

type DiscoverStackParamList = {

    Discover: undefined

    Category: {
        category: Category
    }

    RecipeDetail: {
        recipeId: string
    }
}

// Stack Mes recettes

type MyRecipesStackParamList = {

    MyRecipes: undefined

    RecipeForm: {
        recipeId?: string
    } | undefined

    RecipeDetail: {
        recipeId: string
    }
}

// Stack Carnet

type JournalStackParamList = {

    Journal: undefined

   JournalForm: {
    recipeId?: string
    entryId?: string
} | undefined

    JournalDetail: {
        entryId: string
    }
}

// Navigation par onglets

type MainTabParamList = {

    DiscoverTab:
        NavigatorScreenParams<DiscoverStackParamList>
        | undefined

    MyRecipesTab:
        NavigatorScreenParams<MyRecipesStackParamList>
        | undefined

    ShoppingTab: undefined

    JournalTab:
        NavigatorScreenParams<JournalStackParamList>
        | undefined
}

// Navigation principale

type RootStackParamList = {

    Auth:
        NavigatorScreenParams<AuthStackParamList>
        | undefined

    Main:
        NavigatorScreenParams<MainTabParamList>
        | undefined

    Profile: undefined

QRScanner: {

    mode: "discover" | "journal"

} | undefined}

export type {
    AuthStackParamList,
    DiscoverStackParamList,
    MyRecipesStackParamList,
    JournalStackParamList,
    MainTabParamList,
    RootStackParamList
}
