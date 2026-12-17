
import QuickCrypto from "react-native-quick-crypto"

const ITERATIONS = 600000
const KEY_LENGTH = 32
const DIGEST = "sha256"

function generateSalt(): string {

    return QuickCrypto
        .randomBytes(16)
        .toString("hex")
}

function generateId(): string {

    return QuickCrypto
        .randomBytes(16)
        .toString("hex")
}

function hashPassword(
    password: string,
    salt: string
): Promise<string> {

    return new Promise((resolve, reject) => {

        QuickCrypto.pbkdf2(
            password,
            salt,
            ITERATIONS,
            KEY_LENGTH,
            DIGEST,
            (error, derivedKey) => {

                if (error || !derivedKey) {
                    reject(
                        error ?? new Error(
                            "Erreur de hachage."
                        )
                    )
                    return
                }

                resolve(
                    derivedKey.toString("hex")
                )
            }
        )
    })
}

async function verifyPassword(
    password: string,
    salt: string,
    storedHash: string
): Promise<boolean> {

    const computedHash = await hashPassword(
        password,
        salt
    )

    return computedHash === storedHash
}

export {
    generateSalt,
    generateId,
    hashPassword,
    verifyPassword
}
