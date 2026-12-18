import React, { useRef, useState } from "react"
import { View, StyleSheet } from "react-native"

import Button from "@/components/atomic-design/atoms/Button"
import { useDialog } from "@/context/DialogContext"
import { spacing } from "@/theme/spacing"
import {
    exportPersonalRecipes,
    importPersonalRecipes
} from "@/store/recipeTransfer"

type RecipeTransferActionsProps = {
    hasRecipes: boolean
}

function RecipeTransferActions({ hasRecipes }: RecipeTransferActionsProps) {

    const { showSuccess, showError } = useDialog()
    const [operation, setOperation] = useState<"import" | "export" | null>(null)
    const busy = useRef(false)

    async function handleTransfer(kind: "import" | "export") {
        if (busy.current) {
            return
        }

        busy.current = true
        setOperation(kind)

        try {
            if (kind === "export") {
                const saved = await exportPersonalRecipes()

                if (saved) {
                    showSuccess("Export terminé", "Vos recettes ont été enregistrées en JSON.")
                }
            } else {
                const result = await importPersonalRecipes()

                if (result) {
                    showSuccess(
                        "Import terminé",
                        `${result.imported} recette(s) importée(s). ${result.skipped} doublon(s) ignoré(s).`
                    )
                }
            }
        } catch (error: unknown) {
            showError(
                "Erreur de transfert",
                error instanceof Error ? error.message : "Le transfert a échoué."
            )
        } finally {
            busy.current = false
            setOperation(null)
        }
    }

    return (
        <View style={styles.row}>
            <View style={styles.action}>
                <Button
                    title="Importer JSON"
                    variant="secondary"
                    disabled={operation !== null}
                    loading={operation === "import"}
                    onPress={() => { handleTransfer("import") }}
                />
            </View>

            <View style={styles.action}>
                <Button
                    title="Exporter JSON"
                    variant="secondary"
                    disabled={!hasRecipes || operation !== null}
                    loading={operation === "export"}
                    onPress={() => { handleTransfer("export") }}
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        gap: spacing.sm
    },
    action: {
        flex: 1
    }
})

export default RecipeTransferActions
