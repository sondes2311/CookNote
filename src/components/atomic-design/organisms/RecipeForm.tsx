import React from "react"
import PhotoPicker from "@/components/atomic-design/molecules/PhotoPicker"
import {
    View,
    Pressable,
    StyleSheet
} from "react-native"

import type {
    RecipeFormProps
} from "@/types/RecipeForm"

import type {
    Category,
    Difficulty
} from "@/types/Recipe"

import {
    useTheme
} from "@/theme/ThemeContext"

import {
    spacing
} from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import Input from "@/components/atomic-design/atoms/Input"

import Button from "@/components/atomic-design/atoms/Button"

import IngredientFields from "@/components/atomic-design/organisms/IngredientFields"

import StepFields from "@/components/atomic-design/organisms/StepFields"

const categoryOptions: {
    value: Category
    label: string
}[] = [

    { value: "entree", label: "Entrée" },

    { value: "plat", label: "Plat" },

    { value: "dessert", label: "Dessert" },

    {
        value: "petit-dejeuner",
        label: "Petit-déjeuner"
    },

    { value: "collation", label: "Collation" }
]

const difficultyOptions: {
    value: Difficulty
    label: string
}[] = [

    { value: "facile", label: "Facile" },

    { value: "moyen", label: "Moyen" },

    { value: "difficile", label: "Difficile" }
]

function RecipeForm(
    props: RecipeFormProps
) {

    const {

        form,

        isEditing,

        onChange,

        onSubmit,

        onCancel

    } = props

    const { colors } = useTheme()

    return (

        <View style={styles.container}>

            <Text variant="subtitle">
                Informations générales
            </Text>
<PhotoPicker

    title="Photo de la recette"

    photoUri={
        form.image.startsWith("file://")
            ? form.image
            : ""
    }

    onChange={image =>
        onChange({
            ...form,
            image
        })
    }
/>
            <Input

                label="Nom de la recette"

                placeholder="Ex : Pâtes au poulet"

                value={form.title}

                onChangeText={title =>
                    onChange({
                        ...form,
                        title
                    })
                }
            />

            <Text>
                Catégorie
            </Text>

            <View style={styles.options}>

                {categoryOptions.map(option => {

                    const selected =
                        form.category === option.value

                    return (

                        <Pressable

                            key={option.value}

                            accessibilityRole="button"

                            accessibilityState={{
                                selected
                            }}

                            onPress={() =>
                                onChange({
                                    ...form,
                                    category: option.value
                                })
                            }

                            style={[
                                styles.option,
                                {
                                    backgroundColor: selected
                                        ? colors.primary
                                        : colors.surface,

                                    borderColor: selected
                                        ? colors.primary
                                        : colors.border
                                }
                            ]}
                        >

                            <Text
                                style={{
                                    color: selected
                                        ? "#FFFFFF"
                                        : colors.text
                                }}
                            >
                                {option.label}
                            </Text>

                        </Pressable>

                    )
                })}

            </View>

            <Text>
                Difficulté
            </Text>

            <View style={styles.options}>

                {difficultyOptions.map(option => {

                    const selected =
                        form.difficulty === option.value

                    return (

                        <Pressable

                            key={option.value}

                            accessibilityRole="button"

                            accessibilityState={{
                                selected
                            }}

                            onPress={() =>
                                onChange({
                                    ...form,

                                    difficulty: option.value
                                })
                            }

                            style={[
                                styles.option,
                                {
                                    backgroundColor: selected
                                        ? colors.primary
                                        : colors.surface,

                                    borderColor: selected
                                        ? colors.primary
                                        : colors.border
                                }
                            ]}
                        >

                            <Text
                                style={{
                                    color: selected
                                        ? "#FFFFFF"
                                        : colors.text
                                }}
                            >
                                {option.label}
                            </Text>

                        </Pressable>

                    )
                })}

            </View>

            <Input

                label="Durée (minutes)"

                placeholder="Ex : 30"

                keyboardType="number-pad"

                value={form.durationMin}

                onChangeText={durationMin =>
                    onChange({
                        ...form,
                        durationMin
                    })
                }
            />

            <Input

                label="Nombre de portions"

                placeholder="Ex : 4"

                keyboardType="number-pad"

                value={form.servings}

                onChangeText={servings =>
                    onChange({
                        ...form,
                        servings
                    })
                }
            />

            <IngredientFields

                ingredients={form.ingredients}

                onChange={ingredients =>
                    onChange({
                        ...form,
                        ingredients
                    })
                }
            />

            <StepFields

                steps={form.steps}

                onChange={steps =>
                    onChange({
                        ...form,
                        steps
                    })
                }
            />

            <Button

                title={
                    isEditing
                        ? "Enregistrer les modifications"
                        : "Créer la recette"
                }

                onPress={onSubmit}
            />

            <Button

                title="Annuler"

                variant="secondary"

                onPress={onCancel}
            />

        </View>
    )
}

const styles = StyleSheet.create({

    container: {

        gap: spacing.lg,

        paddingBottom: spacing.xxl
    },

    options: {

        flexDirection: "row",

        flexWrap: "wrap",

        gap: spacing.sm
    },

    option: {

        paddingVertical: spacing.sm,

        paddingHorizontal: spacing.md,

        borderWidth: 1,

        borderRadius: 20
    }
})

export default RecipeForm