import React, {
    useMemo,
    useState
} from "react"

import {
    View,
    SectionList,
    StyleSheet
} from "react-native"
import {
    useDialog
} from "@/context/DialogContext"
import type {
    ShoppingItem
} from "@/types/ShoppingItem"

import {
    useAuthStore
} from "@/store/useAuthStore"

import {
    useShoppingStore,
    groupShoppingItems
} from "@/store/useShoppingStore"

import {
    mergeShoppingItems
} from "@/utils/mergeShoppingItems"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import ShoppingItemRow from "@/components/atomic-design/molecules/ShoppingItemRow"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

const EMPTY_ITEMS: ShoppingItem[] = []

function ShoppingScreen() {
    const { showDialog } = useDialog()

    const [mergedView, setMergedView] = useState(false)
    const { colors } = useTheme()

    const userId = useAuthStore(
        state => state.session?.id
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

    const mergedItems = useMemo(
        () => mergeShoppingItems(items),
        [items]
    )

    const sections = useMemo(
        () => groupShoppingItems(mergedView ? mergedItems : items),
        [items, mergedItems, mergedView]
    )

    function getSourceIds(itemId: string): string[] {

        if (!mergedView) {
            return [itemId]
        }

        return mergedItems.find(item => item.id === itemId)
            ?.sourceIds ?? []
    }

    function handleToggleItem(itemId: string) {
        toggleItems(getSourceIds(itemId))
    }

    function handleRemoveItem(itemId: string) {
        removeItems(getSourceIds(itemId))
    }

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

        ? checkedCount / total

        : 0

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

            title="Liste de courses"

            subtitle="Organisez vos achats"

            scrollable={false}

            padded={false}
        >

            <View style={styles.container}>

                <SectionList

                    sections={sections}

                    keyExtractor={item => item.id}

                    stickySectionHeadersEnabled={false}

                    contentContainerStyle={
                        styles.listContent
                    }

                    ListHeaderComponent={

                        total > 0 ? (

                            <View
                                style={[
                                    styles.summary,
                                    {
                                        backgroundColor:
                                            colors.surface,

                                        borderColor:
                                            colors.border
                                    }
                                ]}
                            >

                                <Text variant="subtitle">

                                    {remaining} article(s)
                                    restant(s)

                                </Text>

                                <Text muted>

                                    {checkedCount} sur {total}
                                    {" "}achetés

                                </Text>

                                <View
                                    style={[
                                        styles.progressTrack,
                                        {
                                            backgroundColor:
                                                colors.border
                                        }
                                    ]}
                                >

                                    <View
                                        style={[
                                            styles.progressFill,
                                            {
                                                backgroundColor:
                                                    colors.primary,

                                                width:
                                                    `${progress * 100}%`
                                            }
                                        ]}
                                    />

                                </View>

                                {mergedView && (
                                    <Text variant="caption" muted>
                                        Progression calculée sur les articles par recette.
                                    </Text>
                                )}

                                <Button
                                    title={mergedView
                                        ? "Afficher par recette"
                                        : "Fusionner par ingrédient"}
                                    variant="secondary"
                                    onPress={() => setMergedView(value => !value)}
                                />

                            </View>

                        ) : undefined
}

                    renderSectionHeader={({
                        section
                    }) => (

                        <Text
                            style={[
                                styles.sectionTitle,
                                {
                                    color: colors.primary
                                }
                            ]}
                        >

                            {section.title}

                        </Text>

                    )}

                    renderItem={({ item }) => (

                        <ShoppingItemRow

                            item={item}

                            onToggle={handleToggleItem}

                            onRemove={handleRemoveItem}
                        />

                    )}

                    ListEmptyComponent={

                        <View style={styles.empty}>

                            <Text style={styles.emptyIcon}>

                                🛒

                            </Text>

                            <Text variant="subtitle">

                                Votre liste est vide

                            </Text>

                            <Text
                                style={[styles.centeredText, { color:
                                        colors.textSecondary }]}
                            >

                                Ajoutez les ingrédients
                                depuis une recette.

                            </Text>

                        </View>
                    }

                    ListFooterComponent={

                        total > 0 ? (

                            <View style={styles.actions}>

                                {checkedCount > 0 && (

                                    <Button

                                        title="Supprimer les articles achetés"

                                        variant="secondary"

                                        onPress={
                                            handleRemoveChecked
                                        }
                                    />

                                )}

                                <Button

                                    title="Vider la liste"

                                    variant="danger"

                                    onPress={handleClear}
                                />

                            </View>

                                          ) : undefined
                    }
                />

            </View>

        </AppLayout>
    )
}

const styles = StyleSheet.create({
    centeredText: { textAlign: "center" },


    container: {

        flex: 1
    },

    listContent: {

        padding: spacing.lg,

        paddingBottom: spacing.xxl,

        flexGrow: 1
    },

    summary: {

        padding: spacing.lg,

        gap: spacing.md,

        borderRadius: 16,

        borderWidth: 1,

        marginBottom: spacing.lg
    },

    progressTrack: {

        height: 8,

        borderRadius: 10,

        overflow: "hidden"
    },

    progressFill: {

        height: 8,

        borderRadius: 10
    },

    sectionTitle: {

        fontSize: 18,

        fontWeight: "700",

        marginVertical: spacing.md
    },

    empty: {

        flex: 1,

        minHeight: 350,

        alignItems: "center",

        justifyContent: "center",

        gap: spacing.md
    },

    emptyIcon: {

        fontSize: 64,

        lineHeight: 80
    },

    actions: {

        gap: spacing.md,

        marginTop: spacing.lg
    }
})

export default ShoppingScreen
