import React from "react"

import {
    View,
    StyleSheet
} from "react-native"

import type {
    IngredientFieldsProps,
    IngredientForm
} from "@/types/RecipeForm"

import {
    createEmptyIngredient
} from "@/utils/recipeForm"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import Input from "@/components/atomic-design/atoms/Input"

import Button from "@/components/atomic-design/atoms/Button"

function IngredientFields(
    props: IngredientFieldsProps
) {

    const {
        ingredients,
        onChange
    } = props

    const { colors } = useTheme()

    function handleAdd() {

        onChange([
            ...ingredients,
            createEmptyIngredient()
        ])
    }

    function handleRemove(id: string) {

        onChange(
            ingredients.filter(
                ingredient => ingredient.id !== id
            )
        )
    }

    function handleUpdate(

        id: string,

        field: "name" | "quantity" | "unit",

        value: string

    ) {

        onChange(
            ingredients.map(
                ingredient =>

                    ingredient.id === id

                        ? {
                            ...ingredient,
                            [field]: value
                        }

                        : ingredient
            )
        )
    }

    return (

        <View style={styles.container}>

            <Text variant="subtitle">
                Ingrédients
            </Text>

            {ingredients.map(
                (ingredient: IngredientForm, index) => (

                    <View

                        key={ingredient.id}

                        style={[
                            styles.card,
                            {
                                backgroundColor: colors.surface,

                                borderColor: colors.border
                            }
                        ]}
                    >

                        <Text>
                            Ingrédient {index + 1}
                        </Text>

                        <Input

                            label="Nom"

                            placeholder="Ex : Farine"

                            value={ingredient.name}

                            onChangeText={value =>
                                handleUpdate(
                                    ingredient.id,
                                    "name",
                                    value
                                )
                            }
                        />

                        <Input

                            label="Quantité"

                            placeholder="Ex : 200"

                            keyboardType="decimal-pad"

                            value={ingredient.quantity}

                            onChangeText={value =>
                                handleUpdate(
                                    ingredient.id,
                                    "quantity",
                                    value
                                )
                            }
                        />

                        <Input

                            label="Unité"

                            placeholder="Ex : g, ml, pièce"

                            value={ingredient.unit}

                            onChangeText={value =>
                                handleUpdate(
                                    ingredient.id,
                                    "unit",
                                    value
                                )
                            }
                        />

                        {ingredients.length > 1 && (

                            <Button

                                title="Supprimer"

                                variant="danger"

                                onPress={() =>
                                    handleRemove(
                                        ingredient.id
                                    )
                                }
                            />

                        )}

                    </View>

                )
            )}

            <Button

                title="+ Ajouter un ingrédient"

                variant="secondary"

                onPress={handleAdd}
            />

        </View>
    )
}

const styles = StyleSheet.create({

    container: {

        gap: spacing.md
    },

    card: {

        padding: spacing.md,

        gap: spacing.md,

        borderWidth: 1,

        borderRadius: 16
    }
})

export default IngredientFields