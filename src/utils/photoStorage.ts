import RNFS from "react-native-fs"

import {
    launchImageLibrary
} from "react-native-image-picker"

import {
    generateId
} from "@/utils/password"

async function selectAndSavePhoto(): Promise<string | null> {

    const result = await launchImageLibrary({

        mediaType: "photo",

        selectionLimit: 1,

        quality: 0.8,

        maxWidth: 1200,

        maxHeight: 1200
    })

    if (result.didCancel) {

        return null
    }

    if (result.errorCode) {

        throw new Error(

            result.errorMessage ??
            "Impossible de sélectionner la photo."
        )
    }

    const asset = result.assets?.[0]

    if (!asset?.uri) {

        throw new Error(
            "Aucune photo sélectionnée."
        )
    }

    const directory =
        `${RNFS.DocumentDirectoryPath}/cooknote-photos`

    await RNFS.mkdir(directory)

    const extension =

        asset.type === "image/png"

            ? "png"

            : asset.type === "image/webp"

                ? "webp"

                : "jpg"

    const destination =
        `${directory}/${generateId()}.${extension}`

    const source = asset.uri.replace(
        /^file:\/\//,
        ""
    )

    await RNFS.copyFile(
        source,
        destination
    )

    return `file://${destination}`
}

export {
    selectAndSavePhoto
}