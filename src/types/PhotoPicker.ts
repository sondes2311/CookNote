type PhotoPickerProps = {

    title?: string

    photoUri: string

    onChange: (
        photoUri: string
    ) => void
}

export type {
    PhotoPickerProps
}