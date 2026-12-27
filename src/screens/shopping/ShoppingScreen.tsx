import React, {
    useEffect,
    useMemo,
    useState
} from "react"
import { useNavigation } from "@react-navigation/native"

import type {
    NavigationProp
} from "@react-navigation/native"

import type {
    RootStackParamList
} from "@/types/Navigation"
import type {
    Recipe
} from "@/types/Recipe"
import {
     View,
    Image,
    SectionList,
    Pressable,
    StyleSheet
} from "react-native"
import {
    getRecipeImage
} from "@/utils/recipeImages"

import {
    useRecipesStore
} from "@/store/useRecipesStore"
import { useDialog } from "@/context/DialogContext"

import type {
    ShoppingItem
} from "@/types/ShoppingItem"

import { useAuthStore } from "@/store/useAuthStore"

import {
    useShoppingStore,
    groupShoppingItems
} from "@/store/useShoppingStore"

import {
    mergeShoppingItems
} from "@/utils/mergeShoppingItems"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import ShoppingItemRow from "@/components/atomic-design/molecules/ShoppingItemRow"

import Text from "@/components/atomic-design/atoms/Text"

const EMPTY_ITEMS: ShoppingItem[] = []

const viewOptions = [
    {
        label: "Par recette",
        merged: false
    },
    {
        label: "Par ingrédient",
        merged: true
    }
]

function ShoppingScreen() {

    const { showDialog } = useDialog()
const profileNavigation =
    useNavigation<NavigationProp<RootStackParamList>>()
    const { colors, isDark } = useTheme()

    const [mergedView, setMergedView] =
        useState(false)

    const userId = useAuthStore(
        state => state.session?.id
    )
const [catalogRecipes, setCatalogRecipes] =
    useState<Recipe[]>([])

const getCatalogForSelection = useRecipesStore(
    state => state.getCatalogForSelection
)

const personalRecipes = useRecipesStore(
    state => userId
        ? state.personalRecipes[userId]
        : undefined
)
    const items = useShoppingStore(
        state => userId
            ? state.items[userId] ?? EMPTY_ITEMS
            : EMPTY_ITEMS
    )

    const toggleItems = useShoppingStore(
        state => state.toggleItems
    )

    const removeItems = useShoppingStore(
        state => state.removeItems
    )

    const removeChecked = useShoppingStore(
        state => state.removeChecked
    )

    const clearShoppingList = useShoppingStore(
        state => state.clearShoppingList
    )

    // Fusion des ingrédients identiques
useEffect(() => {

    let active = true

    async function loadCatalog() {

        try {

            const recipes =
                await getCatalogForSelection()

            if (active) {

                setCatalogRecipes(recipes)
            }

        } catch {

            // Les courses restent disponibles.
            // Les images enregistrées ou les icônes
            // de remplacement seront utilisées.
        }
    }

    loadCatalog()

    return () => {
        active = false
    }

}, [getCatalogForSelection])
    const mergedItems = useMemo(
        () => mergeShoppingItems(items),
        [items]
    )

 const sections = useMemo(
    () => mergedView
        ? (
            mergedItems.length > 0
                ? [{
                    title: "Ingrédients fusionnés",
                    recipeId: "merged",
                    data: mergedItems
                }]
                : []
        )
        : groupShoppingItems(items),

    [items, mergedItems, mergedView]
)

    // Identifiants des articles d'origine

    function getSourceIds(itemId: string): string[] {

        if (!mergedView) {
            return [itemId]
        }

        return mergedItems.find(
            item => item.id === itemId
        )?.sourceIds ?? []
    }

    function handleToggleItem(itemId: string) {

        const ids = getSourceIds(itemId)

        if (ids.length > 0) {
            toggleItems(ids)
        }
    }

    function handleRemoveItem(itemId: string) {

        const ids = getSourceIds(itemId)

        if (ids.length === 0) {
            return
        }

        showDialog(
            "Supprimer un article",

            mergedView
                ? "Supprimer cet ingrédient de toutes les recettes concernées ?"
                : "Voulez-vous supprimer cet article ?",

            [
                {
                    text: "Supprimer",
                    style: "destructive",
                    onPress: () => removeItems(ids)
                },
                {
                    text: "Annuler",
                    style: "cancel"
                }
            ],

            "danger"
        )
    }

    // Statistiques des achats

    const total = items.length

    const checkedCount = useShoppingStore(
        state => userId
            ? (state.items[userId] ?? [])
                .filter(item => item.checked)
                .length
            : 0
    )

    const remaining = total - checkedCount

    const progress = total > 0
        ? Math.round((checkedCount / total) * 100)
        : 0

    // Suppression des articles achetés

    function handleRemoveChecked() {

        showDialog(
            "Articles achetés",

            "Voulez-vous supprimer tous les articles cochés ?",

            [
                {
                    text: "Supprimer",
                    style: "destructive",
                    onPress: removeChecked
                },
                {
                    text: "Annuler",
                    style: "cancel"
                }
            ],

            "danger"
        )
    }

    // Vider la liste

    function handleClear() {

        showDialog(
            "Vider la liste de courses",

            "Tous les articles de votre liste seront supprimés.",

            [
                {
                    text: "Vider la liste",
                    style: "destructive",
                    onPress: clearShoppingList
                },
                {
                    text: "Annuler",
                    style: "cancel"
                }
            ],

            "danger"
        )
    }

    return (
    <AppLayout

    title="Mes courses"

    subtitle="Organisez vos achats"

    scrollable={false}

    padded={false}

    onProfilePress={() =>
        profileNavigation.navigate("Profile")
    }
>

            <SectionList

                sections={sections}

                keyExtractor={item => item.id}

                stickySectionHeadersEnabled={false}

                showsVerticalScrollIndicator={false}

                contentContainerStyle={styles.listContent}

                ListHeaderComponent={total > 0 ? (

                    <View style={styles.header}>

                        {/* Carte de progression */}

                        <View
                            style={[
                                styles.progressCard,
                                {
                                    backgroundColor:
                                        colors.primary + "12",

                                    borderColor:
                                        colors.primary + "25"
                                }
                            ]}
                        >

                            <View style={styles.progressHeader}>

                                <View style={styles.progressInfo}>

                                    <Text
                                        style={[
                                            styles.progressTitle,
                                            { color: colors.primary }
                                        ]}
                                    >
                                        Progression des achats
                                    </Text>

                                    <Text
                                        style={[
                                            styles.progressSubtitle,
                                            { color: colors.textSecondary }
                                        ]}
                                    >
                                        {checkedCount} / {total} articles achetés
                                    </Text>

                                </View>

                                <Text
                                    style={[
                                        styles.percentage,
                                        { color: colors.primary }
                                    ]}
                                >
                                    {progress}%
                                </Text>

                            </View>

                            <View
                                accessibilityRole="progressbar"
                                accessibilityValue={{
                                    min: 0,
                                    max: 100,
                                    now: progress
                                }}
                                style={[
                                    styles.progressTrack,
                                    {
                                        backgroundColor:
                                            colors.primary + "20"
                                    }
                                ]}
                            >

                                <View
                                    style={[
                                        styles.progressFill,
                                        {
                                            backgroundColor:
                                                colors.primary,

                                            width: `${progress}%`
                                        }
                                    ]}
                                />

                            </View>

                            <Text
                                style={[
                                    styles.remainingText,
                                    { color: colors.primary }
                                ]}
                            >
                                {remaining === 0
                                    ? "✓ Tous vos achats sont terminés !"
                                    : `${remaining} article(s) restant(s)`}
                            </Text>

                        </View>

                        {/* Actions principales */}

                        <View style={styles.actions}>

                            <Pressable

                                onPress={handleRemoveChecked}

                                disabled={checkedCount === 0}

                                accessibilityRole="button"

                                accessibilityState={{
                                    disabled: checkedCount === 0
                                }}

                                style={[
                                    styles.actionButton,
                                    {
                                        backgroundColor: colors.surface,
                                        borderColor: colors.border
                                    },
                                    checkedCount === 0 &&
                                        styles.disabledButton
                                ]}
                            >

                                <Text
                                    style={[
                                        styles.actionText,
                                        { color: colors.primary }
                                    ]}
                                >
                                    ✓ Supprimer cochés
                                </Text>

                            </Pressable>

                            <Pressable

                                onPress={handleClear}

                                accessibilityRole="button"

                                style={[
                                    styles.actionButton,
                                    {
                                        backgroundColor:
                                            colors.error + "10",

                                        borderColor:
                                            colors.error + "25"
                                    }
                                ]}
                            >

                                <Text
                                    style={[
                                        styles.actionText,
                                        { color: colors.error }
                                    ]}
                                >
                                    Tout vider
                                </Text>

                            </Pressable>

                        </View>

                        {/* Choix du mode d'affichage */}

                        <View
                            style={[
                                styles.segmentContainer,
                                {
                                    backgroundColor: colors.surface,
                                    borderColor: colors.border
                                }
                            ]}
                        >

                            {viewOptions.map(option => {

                                const selected =
                                    mergedView === option.merged

                                return (

                                    <Pressable

                                        key={option.label}

                                        onPress={() =>
                                            setMergedView(option.merged)
                                        }

                                        accessibilityRole="tab"

                                        accessibilityState={{
                                            selected
                                        }}

                                        style={[
                                            styles.segment,
                                            {
                                                backgroundColor: selected
                                                    ? colors.primary
                                                    : colors.surface
                                            }
                                        ]}
                                    >

                                        <Text
                                            style={[
                                                styles.segmentText,
                                                {
                                                    color: selected
                                                        ? (
                                                            isDark
                                                                ? colors.background
                                                                : colors.white
                                                        )
                                                        : colors.textSecondary
                                                }
                                            ]}
                                        >
                                            {option.label}
                                        </Text>

                                    </Pressable>
                                )
                            })}

                        </View>

                        {/* Résumé de la liste */}

                        <View style={styles.summary}>

                            <Text
                                style={[
                                    styles.summaryTitle,
                                    { color: colors.text }
                                ]}
                            >
                                {mergedView
                                    ? "Mes ingrédients"
                                    : "Mes recettes"}
                            </Text>

                            <Text
                                style={[
                                    styles.summaryCount,
                                    { color: colors.textSecondary }
                                ]}
                            >
                                {mergedView
                                    ? `${mergedItems.length} ingrédients`
                                    : `${sections.length} recette(s)`}
                            </Text>

                        </View>

                    </View>

             ) : undefined}

               renderSectionHeader={({ section }) => {

    const sectionChecked = section.data.filter(
        item => item.checked
    ).length

    const recipe = personalRecipes?.find(
        item => item.id === section.recipeId
    ) ?? catalogRecipes.find(
        item => item.id === section.recipeId
    )

    const imageName =
        recipe?.image ??
        section.data.find(
            item => item.recipeImage
        )?.recipeImage ??
        ""

    const imageSource = !mergedView && imageName
        ? getRecipeImage(imageName)
        : undefined

    return (

        <View
            style={[
                styles.sectionHeader,
                {
                    backgroundColor:
                        colors.primary + "10"
                }
            ]}
        >

            {imageSource ? (

                <Image
                    source={imageSource}
                    style={styles.recipeThumbnail}
                    resizeMode="cover"
                    accessible={true}
                    accessibilityLabel={section.title}
                />

            ) : (

                <View
                    style={[
                        styles.sectionIconContainer,
                        {
                            backgroundColor:
                                colors.primary + "18"
                        }
                    ]}
                >

                    <Text style={styles.sectionIcon}>
                        {mergedView ? "🥕" : "🍽️"}
                    </Text>

                </View>

            )}

            <View style={styles.sectionInformation}>

                <Text
                    style={[
                        styles.sectionTitle,
                        { color: colors.text }
                    ]}
                >
                    {section.title}
                </Text>

                <Text
                    style={[
                        styles.sectionSubtitle,
                        { color: colors.textSecondary }
                    ]}
                >
                    {sectionChecked} / {section.data.length} achetés
                </Text>

            </View>

            <View
                style={[
                    styles.sectionBadge,
                    {
                        backgroundColor:
                            colors.primary + "15"
                    }
                ]}
            >

                <Text
                    style={[
                        styles.sectionBadgeText,
                        { color: colors.primary }
                    ]}
                >
                    {section.data.length}
                </Text>

            </View>

        </View>
    )
}}
                renderItem={({ item }) => (

                    <ShoppingItemRow

                        item={item}

                        onToggle={handleToggleItem}

                        onRemove={handleRemoveItem}
                    />

                )}

                ListEmptyComponent={

                    <View style={styles.empty}>

                        <View
                            style={[
                                styles.emptyIconContainer,
                                {
                                    backgroundColor:
                                        colors.primary + "12"
                                }
                            ]}
                        >

                            <Text style={styles.emptyIcon}>
                                🛒
                            </Text>

                        </View>

                        <Text variant="subtitle">
                            Votre liste est vide
                        </Text>

                        <Text
                            style={[
                                styles.centeredText,
                                { color: colors.textSecondary }
                            ]}
                        >
                            Découvrez une recette et ajoutez
                            ses ingrédients à votre liste de courses.
                        </Text>

                    </View>
                }
            />

        </AppLayout>
    )
}

const styles = StyleSheet.create({
recipeThumbnail: {
    width: 54,
    height: 54,
    borderRadius: 12
},
    listContent: {
        flexGrow: 1,
        padding: spacing.lg,
        paddingBottom: spacing.xxl
    },

    header: {
        gap: spacing.md,
        marginBottom: spacing.md
    },

    // Progression

    progressCard: {
        borderRadius: 20,
        borderWidth: 1,
        padding: spacing.lg,
        gap: spacing.md
    },

    progressHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: spacing.sm
    },

    progressInfo: {
        flex: 1,
        gap: spacing.xs
    },

    progressTitle: {
        fontSize: 16,
        fontWeight: "700"
    },

    progressSubtitle: {
        fontSize: 13
    },

    percentage: {
        fontSize: 30,
        fontWeight: "800"
    },

    progressTrack: {
        height: 9,
        borderRadius: 999,
        overflow: "hidden"
    },

    progressFill: {
        height: "100%",
        borderRadius: 999
    },

    remainingText: {
        fontSize: 12,
        fontWeight: "500"
    },

    // Actions principales

    actions: {
        flexDirection: "row",
        gap: spacing.sm
    },

    actionButton: {
        flex: 1,
        minHeight: 46,
        borderWidth: 1,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        padding: spacing.sm
    },

    actionText: {
        fontSize: 13,
        fontWeight: "600",
        textAlign: "center"
    },

    disabledButton: {
        opacity: 0.45
    },

    // Segments

    segmentContainer: {
        flexDirection: "row",
        borderWidth: 1,
        borderRadius: 14,
        padding: spacing.xs,
        gap: spacing.xs
    },

    segment: {
        flex: 1,
        minHeight: 44,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        padding: spacing.sm
    },

    segmentText: {
        fontSize: 14,
        fontWeight: "600",
        textAlign: "center"
    },

    // Résumé

    summary: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: spacing.sm,
        marginTop: spacing.sm
    },

    summaryTitle: {
        fontSize: 19,
        fontWeight: "700"
    },

    summaryCount: {
        fontSize: 13
    },

    // En-têtes des sections

    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        borderRadius: 14,
        padding: spacing.md,
        gap: spacing.md,
        marginTop: spacing.md,
        marginBottom: spacing.sm
    },

    sectionIconContainer: {
    width: 54,
    height: 54,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center"
},

    sectionIcon: {
        fontSize: 23
    },

    sectionInformation: {
        flex: 1,
        gap: spacing.xs
    },

    sectionTitle: {
        fontSize: 15,
        fontWeight: "700"
    },

    sectionSubtitle: {
        fontSize: 12
    },

    sectionBadge: {
        minWidth: 30,
        height: 30,
        borderRadius: 10,
        paddingHorizontal: spacing.sm,
        alignItems: "center",
        justifyContent: "center"
    },

    sectionBadgeText: {
        fontSize: 13,
        fontWeight: "700"
    },

    // Liste vide

    empty: {
        flex: 1,
        minHeight: 350,
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.md
    },

    emptyIconContainer: {
        width: 110,
        height: 110,
        borderRadius: 55,
        alignItems: "center",
        justifyContent: "center"
    },

    emptyIcon: {
        fontSize: 52,
        lineHeight: 65
    },

    centeredText: {
        textAlign: "center",
        fontSize: 14,
        lineHeight: 22,
        maxWidth: 280
    }
})

export default ShoppingScreen