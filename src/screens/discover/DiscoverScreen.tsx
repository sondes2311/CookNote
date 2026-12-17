
import React from "react"

import { View } from "react-native"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import Text from "@/components/atomic-design/atoms/Text"

import Button from "@/components/atomic-design/atoms/Button"

import { useAuthStore } from "@/store/useAuthStore"

import { useTheme } from "@/theme/ThemeContext"

import { spacing } from "@/theme/spacing"

function DiscoverScreen() {

    const session = useAuthStore(
        state => state.session
    )

    const logout = useAuthStore(
        state => state.logout
    )

    const { isDark, toggleTheme } = useTheme()

    return (
        <AppLayout
            title="Découvrir"
            subtitle={`Bonjour ${session?.name ?? ""}`}
            scrollable
        >

            <View style={{ gap: spacing.lg }}>

                <Text>
                    Découvrez de nouvelles recettes.
                </Text>

                <Button
                    title={
                        isDark
                            ? "Thème clair"
                            : "Thème sombre"
                    }
                    variant="secondary"
                    onPress={toggleTheme}
                />

                <Button
                    title="Se déconnecter"
                    variant="danger"
                    onPress={logout}
                />

            </View>

        </AppLayout>
    )
}

export default DiscoverScreen
