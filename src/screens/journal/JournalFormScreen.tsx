import React, {
    useEffect,
    useState
} from "react"

import {
    View,
    Pressable,
    StyleSheet
} from "react-native"
import { useDialog } from "@/context/DialogContext"
import { useIsFocused } from "@react-navigation/native"

import type {
    CompositeScreenProps
} from "@react-navigation/native"

import type {
    NativeStackScreenProps
} from "@react-navigation/native-stack"

import type {
    BottomTabScreenProps
} from "@react-navigation/bottom-tabs"

import type {
    JournalStackParamList,
    MainTabParamList,
    RootStackParamList
} from "@/types/Navigation"

import type {
    Rating
} from "@/types/JournalEntry"

import type {
    Recipe
} from "@/types/Recipe"

import {
    useJournalStore
} from "@/store/useJournalStore"

import {
    useRecipesStore
} from "@/store/useRecipesStore"

import {
    useAuthStore
} from "@/store/useAuthStore"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import Text from "@/components/atomic-design/atoms/Text"

import Input from "@/components/atomic-design/atoms/Input"

import Button from "@/components/atomic-design/atoms/Button"

import RatingStars from "@/components/atomic-design/molecules/RatingStars"

import PhotoPicker from "@/components/atomic-design/molecules/PhotoPicker"

type JournalFormScreenProps = CompositeScreenProps<
    NativeStackScreenProps<
        JournalStackParamList,
        "JournalForm"
    >,
    CompositeScreenProps<
        BottomTabScreenProps<
            MainTabParamList,
            "JournalTab"
        >,
        NativeStackScreenProps<
            RootStackParamList,
            "Main"
        >
    >
>

const EMPTY_RECIPES: Recipe[] = []
function getToday(): string {

    const today = new Date()

    const year = today.getFullYear()

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0")

    const day = String(
        today.getDate()
    ).padStart(2, "0")

    return `${year}-${month}-${day}`
}

function JournalFormScreen(
    props: JournalFormScreenProps
) {

    const {
        route,
        navigation
    } = props

    const { colors } = useTheme()

    const isFocused = useIsFocused()

    const pendingJournalRecipe = useRecipesStore(
        state => state.pendingJournalRecipe
    )

    const setPendingJournalRecipe = useRecipesStore(
        state => state.setPendingJournalRecipe
    )

    const [scannedRecipe, setScannedRecipe] =
        useState<Recipe | null>(null)

    const getCatalogForSelection = useRecipesStore(
        state => state.getCatalogForSelection
    )

    const {
        showSuccess,
        showError,
        showWarning
    } = useDialog()

    const entryId = route.params?.entryId

    const isEditing =
        entryId !== undefined

    const userId = useAuthStore(
        state => state.session?.id
    )

    const existingEntry = useJournalStore(
        state => userId

            ? state.entries[userId]?.find(
                entry => entry.id === entryId
            )

            : undefined
    )

    const personalRecipes =
        useRecipesStore(
            state => userId

                ? state.personalRecipes[userId]
                    ?? EMPTY_RECIPES

                : EMPTY_RECIPES
        )

    const addEntry = useJournalStore(
        state => state.addEntry
    )

    const updateEntry = useJournalStore(
        state => state.updateEntry
    )

    const [recipes, setRecipes] =
        useState<Recipe[]>([])

    const [loading, setLoading] =
        useState(true)

    const [loadError, setLoadError] =
        useState<string | null>(null)

    const [retry, setRetry] =
        useState(0)

    const [search, setSearch] =
        useState("")

    const [selectedId, setSelectedId] =
        useState(

            existingEntry?.recipeId ??

            route.params?.recipeId ??

            ""
        )

    const [photoUri, setPhotoUri] =
        useState(
            existingEntry?.photoUri ?? ""
        )

    const [date, setDate] =
        useState(
            existingEntry?.date.slice(0, 10)
                ?? getToday()
        )

    const [rating, setRating] =
        useState<Rating>(
            existingEntry?.rating ?? 5
        )

    const [comment, setComment] =
        useState(
            existingEntry?.comment ?? ""
        )

    // Charger les recettes du catalogue

    useEffect(() => {

        let active = true

        setLoading(true)

        setLoadError(null)

        async function load() {

            try {

                const result =
                    await getCatalogForSelection()

                if (active) {

                    setRecipes(result)
                }

            } catch {

                if (active) {

                    setLoadError(
                        "Impossible de charger le catalogue."
                    )
                }

            } finally {

                if (active) {

                    setLoading(false)
                }
            }
        }

        load()

        return () => {

            active = false
        }

    }, [retry, getCatalogForSelection])

    // Récupérer la recette scannée au retour dans le formulaire

    useEffect(() => {

        if (!isFocused || !pendingJournalRecipe) {
            return
        }

        setScannedRecipe(pendingJournalRecipe)

        setSelectedId(pendingJournalRecipe.id)

        setSearch("")

        setPendingJournalRecipe(null)

    }, [
        isFocused,
        pendingJournalRecipe,
        setPendingJournalRecipe
    ])

    function handleScanRecipe() {

        setPendingJournalRecipe(null)

        navigation.navigate("QRScanner", {
            mode: "journal"
        })
    }

    const allRecipes = [

        ...recipes,

        ...personalRecipes
    ]

    // Conserver le résultat du scan même si le catalogue n'est pas chargé

    if (
        scannedRecipe &&
        !allRecipes.some(recipe => recipe.id === scannedRecipe.id)
    ) {

        allRecipes.push(scannedRecipe)
    }

    const selectedRecipe =
        allRecipes.find(
            recipe => recipe.id === selectedId
        )

    const filteredRecipes =
        allRecipes.filter(
            recipe =>
                recipe.title.toLowerCase()
                    .includes(
                        search.trim().toLowerCase()
                    )
        )

    function handleRating(value: number) {

        if (
            value === 1 ||
            value === 2 ||
            value === 3 ||
            value === 4 ||
            value === 5
        ) {

            setRating(value)
        }
    }

    function handleSubmit() {

        const selectedTitle =

            selectedRecipe?.title ??

            (
                existingEntry?.recipeId === selectedId

                    ? existingEntry?.recipeTitle

                    : undefined
            )

        if (!selectedId || !selectedTitle) {

           showWarning(

    "Recette obligatoire",

    "Veuillez sélectionner une recette."
)
            return
        }

        if (!photoUri.trim()) {

           showWarning(

    "Photo obligatoire",

    "Veuillez ajouter une photo."
)

            return
        }

        const parsedDate =
            new Date(`${date}T00:00:00Z`)

        if (
            !/^\d{4}-\d{2}-\d{2}$/.test(date) ||

            Number.isNaN(parsedDate.getTime()) ||

            parsedDate.toISOString().slice(0, 10)
                !== date
        ) {

          showWarning(

    "Date invalide",

    "Utilisez le format AAAA-MM-JJ."
)

            return
        }

        const input = {

            recipeId: selectedId,

            recipeTitle: selectedTitle,

            photoUri,

            date,

            rating,

            comment: comment.trim()
        }

        try {

            if (entryId !== undefined) {

                const updated =
                    updateEntry(entryId, input)

                if (!updated) {

                    throw new Error(
                        "Réalisation introuvable."
                    )
                }

            } else {

                addEntry(input)
            }

         showSuccess(

    "Succès",

    isEditing

        ? "Réalisation modifiée."

        : "Réalisation ajoutée au carnet.",

    [
        {
            text: "Continuer",

            onPress: () =>
                navigation.goBack()
        }
    ]
)
        } catch (error: unknown) {

showError(
    "Erreur",

    error instanceof Error

        ? error.message

        : "Impossible d'enregistrer."
)
        }
    }

    return (

        <AppLayout

            title={

                isEditing

                    ? "Modifier la réalisation"

                    : "Nouvelle réalisation"
            }

            subtitle="Mon carnet culinaire"

            scrollable

            padded
        >

            {isEditing && !existingEntry ? (

                <View style={styles.container}>

                    <Text>

                        Réalisation introuvable.

                    </Text>

                    <Button

                        title="Retour"

                        onPress={() =>
                            navigation.goBack()
                        }
                    />

                </View>

            ) : (

                <View style={styles.container}>

                    <Text variant="subtitle">

                        Choisir une recette

                    </Text>

                    <Button

                        title="Scanner un QR Code"

                        variant="secondary"

                        onPress={handleScanRecipe}
                    />

                    <Input

                        label="Rechercher"

                        placeholder="Nom de la recette..."

                        value={search}

                        onChangeText={setSearch}
                    />

                    {loading && (

                        <Text muted>

                            Chargement du catalogue...

                        </Text>
                    )}

                    {loadError && (

                        <View style={{ gap: spacing.sm }}>

                            <Text
                                style={{
                                    color: colors.error
                                }}
                            >

                                {loadError}

                            </Text>

                            <Button

                                title="Réessayer"

                                variant="secondary"

                                onPress={() =>
                                    setRetry(
                                        previous => previous + 1
                                    )
                                }
                            />

                        </View>
                    )}

                    {selectedRecipe && (

                        <Text
                            style={{
                                color: colors.primary
                            }}
                        >

                            Sélection : {selectedRecipe.title}

                        </Text>
                    )}

                    {filteredRecipes.slice(0, 8).map(
                        recipe => (

                            <Pressable

                                key={recipe.id}

                                accessibilityRole="button"

                                accessibilityState={{
                                    selected:
                                        selectedId === recipe.id
                                }}

                                onPress={() =>
                                    setSelectedId(recipe.id)
                                }

                                style={[
                                    styles.recipeOption,
                                    {
                                        borderColor:
                                            selectedId === recipe.id

                                                ? colors.primary

                                                : colors.border,

                                        backgroundColor:
                                            colors.surface
                                    }
                                ]}
                            >

                                <Text>

                                    {recipe.title}

                                </Text>

                                {selectedId === recipe.id && (

                                    <Text
                                        style={{
                                            color: colors.primary
                                        }}
                                    >

                                        ✓

                                    </Text>
                                )}

                            </Pressable>
                        )
                    )}

                    {filteredRecipes.length > 8 && (

                        <Text muted>

                            Affinez la recherche pour afficher
                            d'autres recettes.

                        </Text>
                    )}

                    {!loading &&
                     !loadError &&
                     filteredRecipes.length === 0 && (

                        <Text muted>

                            Aucune recette trouvée.

                        </Text>
                    )}

                    <PhotoPicker

                        photoUri={photoUri}

                        onChange={setPhotoUri}
                    />

                    <Input

                        label="Date de réalisation"

                        placeholder="AAAA-MM-JJ"

                        value={date}

                        onChangeText={setDate}
                    />

                    <Text variant="subtitle">

                        Ma note

                    </Text>

                    <RatingStars

                        rating={rating}

                        onChange={handleRating}
                    />

                    <Input

                        label="Commentaire"

                        placeholder="Votre expérience culinaire..."

                        multiline

                        value={comment}

                        onChangeText={setComment}
                    />

                    <Button

                        title={

                            isEditing

                                ? "Enregistrer les modifications"

                                : "Ajouter au carnet"
                        }

                        onPress={handleSubmit}
                    />

                    <Button

                        title="Annuler"

                        variant="secondary"

                        onPress={() =>
                            navigation.goBack()
                        }
                    />

                </View>
            )}

        </AppLayout>
    )
}

const styles = StyleSheet.create({

    container: {

        gap: spacing.lg,

        paddingBottom: spacing.xxl
    },

    recipeOption: {

        flexDirection: "row",

        alignItems: "center",

        justifyContent: "space-between",

        borderWidth: 1,

        borderRadius: 12,

        padding: spacing.md
    }
})

export default JournalFormScreen
