import React, {
    useMemo
} from "react"

import {
    View,
    SectionList,
    StyleSheet,
    Alert
} from "react-native"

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

    const { colors } = useTheme()

    const userId = useAuthStore(
        state => state.session?.id
    )

    const items = useShoppingStore(
        state => userId

            ? state.items[userId] ?? EMPTY_ITEMS

            : EMPTY_ITEMS
    )

    const toggleItem = useShoppingStore(
        state => state.toggleItem
    )

    const removeItem = useShoppingStore(
        state => state.removeItem
    )

    const removeChecked = useShoppingStore(
        state => state.removeChecked
    )

    const clearShoppingList = useShoppingStore(
        state => state.clearShoppingList
    )

    const sections = useMemo(
        () => groupShoppingItems(items),
        [items]
    )

    const total = items.length

    const checkedCount = items.filter(
        item => item.checked
    ).length

    const remaining = total - checkedCount

    const progress = total > 0

        ? checkedCount / total

        : 0

    function handleRemoveChecked() {

        Alert.alert(

            "Articles achetés",

            "Supprimer tous les articles cochés ?",

            [

                {
                    text: "Annuler",

                    style: "cancel"
                },

                {
                    text: "Supprimer",

                    style: "destructive",

                    onPress: removeChecked
                }
            ]
        )
    }

    function handleClear() {

        Alert.alert(

            "Vider la liste",

            "Voulez-vous supprimer toutes vos courses ?",

            [

                {
                    text: "Annuler",

                    style: "cancel"
                },

                {
                    text: "Vider",

                    style: "destructive",

                    onPress: clearShoppingList
                }
            ]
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

                            onToggle={toggleItem}

                            onRemove={removeItem}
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
                                style={{
                                    color:
                                        colors.textSecondary,

                                    textAlign: "center"
                                }}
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