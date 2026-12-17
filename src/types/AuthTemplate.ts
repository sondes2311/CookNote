
import type { ReactNode } from "react"

type AuthTemplateProps = {

    title: string

    subtitle: string

    children: ReactNode

    footer?: ReactNode

    onBackPress?: () => void
}

export type {
    AuthTemplateProps
}
