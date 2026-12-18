import {
    PermissionsAndroid,
    Platform
} from "react-native"

async function requestCameraPermission():
    Promise<boolean> {

    if (Platform.OS !== "android") {

        return true
    }

    const permission =
        PermissionsAndroid.PERMISSIONS.CAMERA

    const granted =
        await PermissionsAndroid.check(
            permission
        )

    if (granted) {

        return true
    }

    const result =
        await PermissionsAndroid.request(
            permission
        )

    return result ===
        PermissionsAndroid.RESULTS.GRANTED
}

export {
    requestCameraPermission
}