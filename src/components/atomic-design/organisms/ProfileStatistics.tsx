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
                    { color: colors.text }
                ]}
            >
                Mes statistiques
            </Text>

            <View
                style={[
                    styles.statisticsCard,
                    {
                        backgroundColor:
                            colors.primary + "12"
                    }
                ]}
            >

                <View style={styles.row}>

                    <ProfileStatCard
                        icon="♥"
                        label="Favoris"
                        value={favoritesCount}
                    />

                    <ProfileStatCard
                        icon="▤"
                        label="Recettes créées"
                        value={recipesCount}
                    />

                </View>

                <View
                    style={[
                        styles.divider,
                        {
                            backgroundColor:
                                colors.primary + "25"
                        }
                    ]}
                />

                <View style={styles.row}>

                    <ProfileStatCard

                        icon="✓"

                        label="Plats réalisés"

                        value={cookedCount}
                    />

                    <ProfileStatCard

                        icon="★"

                        label="Note moyenne"

                        value={
                            cookedCount > 0
                                ? averageRating
                                    .toFixed(1)
                                    .replace(".", ",")
                                : "—"
                        }
                    />

                </View>

            </View>

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        gap: spacing.md
    },

    sectionTitle: {
        fontSize: 19,
        fontWeight: "700"
    },

    statisticsCard: {
        borderRadius: 20,
        padding: spacing.md,
        gap: spacing.sm
    },

    row: {
        flexDirection: "row",
        gap: spacing.sm
    },

    divider: {
        height: StyleSheet.hairlineWidth,
        marginHorizontal: spacing.md
    }
})

export default ProfileStatistics