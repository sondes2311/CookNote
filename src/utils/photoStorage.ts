import RNFS from "react-native-fs"

import {
    launchImageLibrary,
    launchCamera
} from "react-native-image-picker"
import {
    requestCameraPermission
} from "@/utils/cameraPermission"
import type {
    ImagePickerResponse
} from "react-native-image-picker"

import {
    generateId
} from "@/utils/password"

// Sauvegarder la photo localement

async function savePhoto(
    result: ImagePickerResponse
): Promise<string | null> {

    if (result.didCancel) {

        return null
    }

    if (result.errorCode) {

        throw new Error(

            result.errorMessage ??
            "Impossible de récupérer la photo."
        )
    }

    const asset = result.assets?.[0]

    if (!asset?.uri) {

        throw new Error(
            "Aucune photo disponible."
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

// Choisir depuis la galerie

async function selectAndSavePhoto():
    Promise<string | null> {

    const result = await launchImageLibrary({

        mediaType: "photo",

        selectionLimit: 1,

        quality: 0.8,

        maxWidth: 1200,

        maxHeight: 1200
    })

    return savePhoto(result)
}

// Prendre une photo avec la caméra
async function captureAndSavePhoto():
    Promise<string | null> {

    const granted =
        await requestCameraPermission()

    if (!granted) {

        throw new Error(
            "Autorisation caméra refusée."
        )
    }

    const result = await launchCamera({

        mediaType: "photo",

        cameraType: "back",

        quality: 0.8,

        maxWidth: 1200,

        maxHeight: 1200,

        saveToPhotos: false
    })

    return savePhoto(result)
}
export {

    selectAndSavePhoto,

    captureAndSavePhoto
}