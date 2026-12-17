
import React from "react"

import {
    FlatList,
    View,
    StyleSheet
} from "react-native"

import type {
    ListRenderItem
} from "react-native"

import CategoryCard from "@/components/atomic-design/molecules/CategoryCard"

import { categories } from "@/constants/categories"

import type {
    CategoryItem,
    CategoryGridProps
} from "@/types/CategoryCard"

import { spacing } from "@/theme/spacing"

function CategoryGrid(props: CategoryGridProps) {

    const {
        onCategoryPress,
        header
    } = props

    const renderItem: ListRenderItem<CategoryItem> =
        ({ item }) => {

            return (
                <View style={styles.item}>

                    <CategoryCard
                        category={item}
                        onPress={onCategoryPress}
                    />

                </View>
            )
        }

    return (
        <FlatList

            style={styles.list}

            data={categories}

            numColumns={2}

            keyExtractor={item => item.id}

            renderItem={renderItem}

            ListHeaderComponent={header}

            ListHeaderComponentStyle={
                styles.header
            }

            columnWrapperStyle={styles.row}

            contentContainerStyle={styles.content}

            keyboardShouldPersistTaps="handled"

            showsVerticalScrollIndicator={false}
        />
    )
}

const styles = StyleSheet.create({

    list: {

        flex: 1
    },

    content: {

        paddingHorizontal: spacing.lg,

        paddingTop: spacing.lg,

        paddingBottom: spacing.xl,

        gap: spacing.md
    },

    header: {

        marginBottom: spacing.sm
    },

    row: {

        gap: spacing.md
    },

    item: {

        flexBasis: 0,

        flexGrow: 1,

        maxWidth: "48%"
    }
})

export default CategoryGrid
