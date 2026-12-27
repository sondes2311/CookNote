import React, {

    createContext,

    useContext,

    useState,

    useRef,

    useCallback

} from "react"

import type { ReactNode } from "react"

import type {

    DialogData,

    DialogAction,

    DialogVariant,

    DialogContextValue

} from "@/types/Dialog"

import AppDialog from "@/components/atomic-design/organisms/AppDialog"

const DialogContext = createContext<
    DialogContextValue | undefined
>(undefined)

function DialogProvider({

    children

}: {

    children: ReactNode

}) {

    const [dialog, setDialog] =
        useState<DialogData | null>(null)

    const currentDialog =
        useRef<DialogData | null>(null)

    const showDialog = useCallback(

        (

            title: string,

            message = "",

            actions?: DialogAction[],

            variant?: DialogVariant

        ) => {

            const dialogActions =

                actions && actions.length > 0

                    ? actions

                    : [{ text: "OK" }]

            const dialogVariant =

                variant ??

                (
                    dialogActions.some(
                        action =>
                            action.style === "destructive"
                    )

                        ? "danger"

                        : "info"
                )

            const nextDialog: DialogData = {

                title,

                message,

                variant: dialogVariant,

                actions: dialogActions
            }

            currentDialog.current = nextDialog

            setDialog(nextDialog)

        }, []
    )
const showSuccess = useCallback(

    (
        title: string,
        message: string,
        actions?: DialogAction[]
    ) => {

        showDialog(
            title,
            message,
            actions,
            "success"
        )
    },

    [showDialog]
)

const showError = useCallback(

    (
        title: string,
        message: string,
        actions?: DialogAction[]
    ) => {

        showDialog(
            title,
            message,
            actions,
            "error"
        )
    },

    [showDialog]
)

const showWarning = useCallback(

    (
        title: string,
        message: string,
        actions?: DialogAction[]
    ) => {

        showDialog(
            title,
            message,
            actions,
            "warning"
        )
    },

    [showDialog]
)
    function handleAction(action: DialogAction) {

        if (

            !dialog ||

            currentDialog.current !== dialog

        ) {
            return
        }

        currentDialog.current = null

        setDialog(null)

        action.onPress?.()
    }

    function handleClose() {

        const cancelAction =
            dialog?.actions.find(

                action =>
                    action.style === "cancel"
            )

        if (cancelAction) {

            handleAction(cancelAction)
        }
    }

    return (

     <DialogContext.Provider

    value={{

        showDialog,

        showSuccess,

        showError,

        showWarning
    }}
>
            {children}

            <AppDialog

                dialog={dialog}

                onAction={handleAction}

                onClose={handleClose}
            />

        </DialogContext.Provider>
    )
}

function useDialog(): DialogContextValue {

    const context = useContext(DialogContext)

    if (!context) {

        throw new Error(

            "useDialog must be used inside DialogProvider"
        )
    }

    return context
}

export {

    DialogProvider,

    useDialog
}