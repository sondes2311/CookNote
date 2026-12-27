import React from "react"

import {
    View,
    StyleSheet
} from "react-native"

import type {
    StepFieldsProps
} from "@/types/RecipeForm"

import {
    createEmptyStep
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

function StepFields(
    props: StepFieldsProps
) {

    const {
        steps,
        onChange
    } = props

    const { colors } = useTheme()

    function handleAdd() {

        onChange([
            ...steps,
            createEmptyStep()
        ])
    }

    function handleRemove(id: string) {

        onChange(
            steps.filter(
                step => step.id !== id
            )
        )
    }

    function handleUpdate(
        id: string,
        description: string
    ) {

        onChange(
            steps.map(
                step => step.id === id

                    ? {
                        ...step,
                        description
                    }

                    : step
            )
        )
    }

    return (

        <View style={styles.container}>

            <Text variant="subtitle">
                Étapes de préparation
            </Text>

            {steps.map((step, index) => (

                <View

                    key={step.id}

                    style={[
                        styles.card,
                        {
                            backgroundColor: colors.surface,

                            borderColor: colors.border
                        }
                    ]}
                >

                    <Input

                        label={`Étape ${index + 1}`}

                        placeholder="Décrivez cette étape..."

                        value={step.description}

                        multiline

                        onChangeText={value =>
                            handleUpdate(
                                step.id,
                                value
                            )
                        }
                    />

                    {steps.length > 1 && (

                        <Button

                            title="Supprimer l'étape"

                            variant="danger"

                            onPress={() =>
                                handleRemove(step.id)
                            }
                        />

                    )}

                </View>

            ))}

            <Button

                title="+ Ajouter une étape"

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

export default StepFields