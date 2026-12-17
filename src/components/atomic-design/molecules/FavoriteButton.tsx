
import React from "react"

import {
    Pressable,
    Text,
    StyleSheet
} from "react-native"

import type {
    FavoriteButtonProps
} from "@/types/FavoriteButton"

import {
    useAuthStore
} from "@/store/useAuthStore"

import {
    useFavoritesStore
} from "@/store/useFavoritesStore"

import {
    useTheme
} from "@/theme/ThemeContext"

function FavoriteButton(props: FavoriteButtonProps) {

    const { recipeId } = props

    const { colors } = useTheme()

    const userId = useAuthStore(
        state => state.session?.id
    )

    const isFavorite = useFavoritesStore(
        state => userId
            ? state.favorites[userId]?.includes(
                recipeId
            ) ?? false
            : false
    )

    const toggleFavorite = useFavoritesStore(
        state => state.toggleFavorite
    )

    return (
        <Pressable

            onPress={() =>
                toggleFavorite(recipeId)
            }

            disabled={!userId}

            accessibilityRole="button"

            accessibilityLabel={
                isFavorite
                    ? "Retirer des favoris"
                    : "Ajouter aux favoris"
            }

            accessibilityState={{
                selected: isFavorite,
                disabled: !userId
            }}

            style={({ pressed }) => [

                styles.button,

                {
                    backgroundColor: colors.surface,

                    borderColor: colors.border,

                    opacity: pressed ? 0.6 : 1
                }
            ]}
        >

            <Text
                style={[
                    styles.icon,
                    {
                        color: isFavorite
                            ? colors.error
                            : colors.textSecondary
                    }
                ]}
            >

                {isFavorite ? "♥" : "♡"}

            </Text>

        </Pressable>
    )
}

const styles = StyleSheet.create({

    button: {

        width: 44,

        height: 44,

        borderRadius: 22,

        borderWidth: 1,

        alignItems: "center",

        justifyContent: "center"
    },

    icon: {

        fontSize: 28,

        lineHeight: 34
    }
})

export default FavoriteButton
