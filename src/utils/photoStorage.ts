import RNFS from "react-native-fs"

import { launchImageLibrary } from "react-native-image-picker"

import type { ImagePickerResponse } from "react-native-image-picker"

import { generateId } from "@/utils/password"

// Copier le fichier dans le dossier permanent de l'application.

async function savePhotoFile(
    uri: string,
    extension: string
): Promise<string> {

    const directory =
        `${RNFS.DocumentDirectoryPath}/cooknote-photos`

    await RNFS.mkdir(directory)

    const destination =
        `${directory}/${generateId()}.${extension}`

    const source = uri.replace(/^file:\/\//, "")

    await RNFS.copyFile(source, destination)

    return `file://${destination}`
}

// Photo temporaire JPEG capturee avec VisionCamera.

async function saveCapturedPhoto(
    filePath: string
): Promise<string> {

    if (!filePath.trim()) {

        throw new Error("Aucune photo disponible.")
    }

    return savePhotoFile(filePath, "jpg")
}

async function saveGalleryPhoto(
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

        throw new Error("Aucune photo disponible.")
    }

    const extension =
        asset.type === "image/png" ? "png" :
        asset.type === "image/webp" ? "webp" :
        asset.type === "image/heic" ? "heic" :
        asset.type === "image/heif" ? "heif" :
        "jpg"

    return savePhotoFile(asset.uri, extension)
}

// La galerie continue d'utiliser react-native-image-picker.

async function selectAndSavePhoto(): Promise<string | null> {

    const result = await launchImageLibrary({

        mediaType: "photo",

        selectionLimit: 1,

        quality: 0.8,

        maxWidth: 1200,

        maxHeight: 1200
    })

    return saveGalleryPhoto(result)
}

export {
    selectAndSavePhoto,
    saveCapturedPhoto
}
