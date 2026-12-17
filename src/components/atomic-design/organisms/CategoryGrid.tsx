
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

import {
    categories
} from "@/constants/categories"

import type {
    CategoryItem,
    CategoryGridProps
} from "@/types/CategoryCard"

import { spacing } from "@/theme/spacing"

function CategoryGrid(props: CategoryGridProps) {

    const { onCategoryPress } = props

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

            data={categories}

            numColumns={2}

            keyExtractor={item => item.id}

            renderItem={renderItem}

            columnWrapperStyle={styles.row}

            contentContainerStyle={styles.content}

            showsVerticalScrollIndicator={false}
        />
    )
}

const styles = StyleSheet.create({

    content: {

        gap: spacing.md,

        paddingBottom: spacing.xl
    },

    row: {

        gap: spacing.md
    },

    item: {

        flex: 1,

        maxWidth: "50%"
    }
})

export default CategoryGrid
