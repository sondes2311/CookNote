import React from "react"

import {
    View,
    StyleSheet
} from "react-native"

import type {
    ProfileStatisticsProps
} from "@/types/Profile"

import { spacing } from "@/theme/spacing"

import { useTheme } from "@/theme/ThemeContext"

import Text from "@/components/atomic-design/atoms/Text"

import ProfileStatCard from "@/components/atomic-design/molecules/ProfileStatCard"

function ProfileStatistics(props: ProfileStatisticsProps) {

    const { colors } = useTheme()

    const {
        recipesCount,
        favoritesCount,
        cookedCount,
        averageRating
    } = props

    return (

        <View style={styles.container}>

            <Text
                style={[
                    styles.sectionTitle,
                    { color: colors.textSecondary }
                ]}
            >
                Mes statistiques
            </Text>

            <View style={styles.row}>

                <ProfileStatCard

                    icon="▤"

                    label="Mes recettes"

                    value={recipesCount}
                />

                <ProfileStatCard

                    icon="♥"

                    label="Favoris"

                    value={favoritesCount}
                />

            </View>

            <View style={styles.row}>

                <ProfileStatCard

                    icon="✓"

                    label="Préparations"

                    value={cookedCount}
                />

                <ProfileStatCard

                    icon="★"

                    label="Note moyenne"

                    value={
                        cookedCount > 0
                            ? `${averageRating.toFixed(1)}/5`
                            : "—"
                    }
                />

            </View>

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        gap: spacing.md
    },

    sectionTitle: {
        fontSize: 12,
        fontWeight: "600",
        textTransform: "uppercase",
        letterSpacing: 0.6
    },

    row: {
        flexDirection: "row",
        gap: spacing.md
    }
})

export default ProfileStatistics