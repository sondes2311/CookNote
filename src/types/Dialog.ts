type DialogVariant =
    | "success"
    | "error"
    | "warning"
    | "info"
    | "danger"

type DialogAction = {

    text: string

    style?: "default" | "cancel" | "destructive"

    onPress?: () => void
}

type DialogData = {

    title: string

    message: string

    variant: DialogVariant

    actions: DialogAction[]
}

type AppDialogProps = {

    dialog: DialogData | null

    onAction: (action: DialogAction) => void

    onClose: () => void
}
type DialogContextValue = {

    showDialog: (

        title: string,

        message?: string,

        actions?: DialogAction[],

        variant?: DialogVariant

    ) => void

    showSuccess: (

        title: string,

        message: string,

        actions?: DialogAction[]

    ) => void

    showError: (

        title: string,

        message: string,

        actions?: DialogAction[]

    ) => void

    showWarning: (

        title: string,

        message: string,

        actions?: DialogAction[]

    ) => void
}

export type {
    DialogVariant,
    DialogAction,
    DialogData,
    AppDialogProps,
    DialogContextValue
}