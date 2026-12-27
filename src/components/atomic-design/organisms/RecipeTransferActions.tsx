import React, { useRef, useState } from "react"

import {
    View,
    Pressable,
    ActivityIndicator,
    StyleSheet
} from "react-native"

import Svg, { Path } from "react-native-svg"

import Text from "@/components/atomic-design/atoms/Text"

import { useDialog } from "@/context/DialogContext"
import { useTheme } from "@/theme/ThemeContext"
import { spacing } from "@/theme/spacing"

import {
    exportPersonalRecipes,
    importPersonalRecipes
} from "@/store/recipeTransfer"

type RecipeTransferActionsProps = {
    hasRecipes: boolean
}

function RecipeTransferActions({
    hasRecipes
}: RecipeTransferActionsProps) {

    const { showSuccess, showError } = useDialog()

    const { colors } = useTheme()

    const [operation, setOperation] =
        useState<"import" | "export" | null>(null)

    const busy = useRef(false)

    async function handleTransfer(
        kind: "import" | "export"
    ) {

        if (busy.current) {
            return
        }

        busy.current = true

        setOperation(kind)

        try {

            if (kind === "export") {

                const saved =
                    await exportPersonalRecipes()

                if (saved) {

                    showSuccess(
                        "Export terminé",
                        "Vos recettes ont été enregistrées en JSON."
                    )
                }

            } else {

                const result =
                    await importPersonalRecipes()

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
                error instanceof Error
                    ? error.message
                    : "Le transfert a échoué."
            )

        } finally {

            busy.current = false

            setOperation(null)
        }
    }

    return (

        <View style={styles.row}>

            {/* Importer JSON */}

            <Pressable

                onPress={() => {
                    handleTransfer("import")
                }}

                disabled={operation !== null}

                accessibilityRole="button"

                accessibilityLabel="Importer JSON"

                accessibilityState={{
                    disabled: operation !== null,
                    busy: operation === "import"
                }}

                style={({ pressed }) => [
                    styles.action,
                    {
                        backgroundColor: colors.surface,
                        borderColor: colors.primary
                    },
                    pressed && styles.pressed,
                    operation === "export" && styles.disabled
                ]}
            >

                {operation === "import" ? (

                    <ActivityIndicator
                        size="small"
                        color={colors.primary}
                    />

                ) : (

                    <Svg
                        width={22}
                        height={22}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={colors.primary}
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >

                        <Path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />

                        <Path d="M14 2v6h6" />

                        <Path d="M12 10v8" />

                        <Path d="m9 15 3 3 3-3" />

                    </Svg>

                )}

                <Text
                    style={[
                        styles.actionText,
                        { color: colors.primary }
                    ]}
                >
                    {operation === "import"
                        ? "Importation..."
                        : "Importer JSON"}
                </Text>

            </Pressable>

            {/* Exporter JSON */}

            <Pressable

                onPress={() => {
                    handleTransfer("export")
                }}

                disabled={!hasRecipes || operation !== null}

                accessibilityRole="button"

                accessibilityLabel="Exporter JSON"

                accessibilityState={{
                    disabled: !hasRecipes || operation !== null,
                    busy: operation === "export"
                }}

                style={({ pressed }) => [
                    styles.action,
                    {
                        backgroundColor: colors.surface,
                        borderColor: colors.primary
                    },
                    pressed && styles.pressed,
                    (!hasRecipes || operation === "import")
                        && styles.disabled
                ]}
            >

                {operation === "export" ? (

                    <ActivityIndicator
                        size="small"
                        color={colors.primary}
                    />

                ) : (

                    <Svg
                        width={22}
                        height={22}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={colors.primary}
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >

                        <Path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />

                        <Path d="M14 2v6h6" />

                        <Path d="M12 18v-8" />

                        <Path d="m9 13 3-3 3 3" />

                    </Svg>

                )}

                <Text
                    style={[
                        styles.actionText,
                        { color: colors.primary }
                    ]}
                >
                    {operation === "export"
                        ? "Exportation..."
                        : "Exporter JSON"}
                </Text>

            </Pressable>

        </View>
    )
}

const styles = StyleSheet.create({

    row: {
        flexDirection: "row",
        gap: spacing.sm
    },

    action: {
        flex: 1,
        flexDirection: "row",
        minHeight: 48,
        borderWidth: 1,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
        padding: spacing.sm,
        gap: spacing.xs
    },

    actionText: {
        fontSize: 13,
        fontWeight: "600",
        flexShrink: 1,
        textAlign: "center"
    },

    pressed: {
        opacity: 0.75
    },

    disabled: {
        opacity: 0.45
    }
})

export default RecipeTransferActions