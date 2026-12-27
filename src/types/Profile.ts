type ProfileHeaderProps = {

    name: string

    email: string
}

type ProfileStatCardProps = {

    icon: string

    label: string

    value: string | number
}

type ProfileStatisticsProps = {

    recipesCount: number

    favoritesCount: number

    cookedCount: number

    averageRating: number
}

type SettingsRowProps = {

    icon: string

    title: string

    description?: string

    value: boolean

    onValueChange: (value: boolean) => void
}

export type {
    ProfileHeaderProps,
    ProfileStatCardProps,
    ProfileStatisticsProps,
    SettingsRowProps
}