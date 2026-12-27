import React from "react"

import {
    View,
    Pressable,
    StyleSheet
} from "react-native"

import Svg, { Path } from "react-native-svg"

import type { RecipeFormProps } from "@/types/RecipeForm"

import type { Category, Difficulty } from "@/types/Recipe"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

import Text from "@/components/atomic-design/atoms/Text"

import Input from "@/components/atomic-design/atoms/Input"

import Button from "@/components/atomic-design/atoms/Button"

import PhotoPicker from "@/components/atomic-design/molecules/PhotoPicker"

import IngredientFields from "@/components/atomic-design/organisms/IngredientFields"

import StepFields from "@/components/atomic-design/organisms/StepFields"

const categoryOptions: {
    value: Category
    label: string
}[] = [

    { value: "entree", label: "Entrée" },
    { value: "plat", label: "Plat" },
    { value: "dessert", label: "Dessert" },
    { value: "petit-dejeuner", label: "Petit-déjeuner" },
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

function RecipeForm(props: RecipeFormProps) {

    const {
        form,
        isEditing,
        onChange,
        onSubmit,
        onCancel
    } = props

    const { colors, isDark } = useTheme()

    const selectedColor = isDark
        ? colors.background
        : colors.white

    return (

        <View style={styles.container}>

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

            {/* Informations générales */}

            <View
                style={[
                    styles.sectionHeader,
                    { backgroundColor: `${colors.primary}15` }
                ]}
            >

                <Text
                    style={[
                        styles.sectionTitle,
                        { color: colors.primary }
                    ]}
                >
                    Informations générales
                </Text>

            </View>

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

            {/* Catégorie */}

            <Text
                style={[
                    styles.sectionLabel,
                    { color: colors.text }
                ]}
            >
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
                            accessibilityState={{ selected }}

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
                                style={[
                                    styles.optionText,
                                    {
                                        color: selected
                                            ? selectedColor
                                            : colors.text
                                    }
                                ]}
                            >
                                {option.label}
                            </Text>

                        </Pressable>

                    )
                })}

            </View>

            {/* Difficulté */}

            <Text
                style={[
                    styles.sectionLabel,
                    { color: colors.text }
                ]}
            >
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
                            accessibilityState={{ selected }}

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
                                style={[
                                    styles.optionText,
                                    {
                                        color: selected
                                            ? selectedColor
                                            : colors.text
                                    }
                                ]}
                            >
                                {option.label}
                            </Text>

                        </Pressable>

                    )
                })}

            </View>

            {/* Durée et portions */}

            <View style={styles.numericRow}>

                <View style={styles.numericField}>

                    <Input
                        label="Durée (min)"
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

                </View>

                <View style={styles.numericField}>

                    <Input
                        label="Portions"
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

                </View>

            </View>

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

            {/* Enregistrement */}

            <Pressable

                onPress={onSubmit}

                accessibilityRole="button"

                accessibilityLabel={
                    isEditing
                        ? "Enregistrer les modifications"
                        : "Créer la recette"
                }

                style={({ pressed }) => [
                    styles.saveButton,
                    { backgroundColor: colors.primary },
                    pressed && styles.pressed
                ]}
            >

                <Svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={selectedColor}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <Path d="m5 12 4 4L19 6" />
                </Svg>

                <Text
                    style={[
                        styles.saveText,
                        { color: selectedColor }
                    ]}
                >
                    {isEditing
                        ? "Enregistrer les modifications"
                        : "Créer la recette"}
                </Text>

            </Pressable>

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
        gap: spacing.md,
        paddingBottom: spacing.xxl
    },

    sectionHeader: {
        padding: spacing.md,
        borderRadius: 12,
        marginTop: spacing.sm
    },

    sectionTitle: {
        fontSize: 17,
        fontWeight: "700"
    },

    sectionLabel: {
        fontSize: 14,
        fontWeight: "600"
    },

    options: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: spacing.sm
    },

    option: {
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        minHeight: 40,
        justifyContent: "center",
        borderRadius: 999,
        borderWidth: 1
    },

    optionText: {
        fontSize: 13,
        fontWeight: "500"
    },

    numericRow: {
        flexDirection: "row",
        gap: spacing.md
    },

    numericField: {
        flex: 1,
        minWidth: 0
    },

    saveButton: {
        minHeight: 54,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 14,
        padding: spacing.md,
        gap: spacing.sm
    },

    saveText: {
        fontSize: 15,
        fontWeight: "700",
        flexShrink: 1,
        textAlign: "center"
    },

    pressed: {
        opacity: 0.75
    }
})

export default RecipeForm