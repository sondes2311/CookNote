
import {
    useState,
    useEffect,
    useCallback
} from "react"

import {
    hydrateStores
} from "@/store/hydration"

function useHydration() {

    const [isHydrated, setIsHydrated] =
        useState(false)

    const [isLoading, setIsLoading] =
        useState(true)

    const [error, setError] =
        useState<string | null>(null)

    const [attempt, setAttempt] =
        useState(0)

    useEffect(() => {

        let isMounted = true

        async function initialize() {

            setIsLoading(true)
            setIsHydrated(false)
            setError(null)

            try {

                await hydrateStores()

                if (isMounted) {

                    setIsHydrated(true)
                }

            } catch (error: unknown) {

                if (isMounted) {

                    setError(
                        error instanceof Error
                            ? error.message
                            : "Erreur de chargement."
                    )
                }

            } finally {

                if (isMounted) {

                    setIsLoading(false)
                }
            }
        }

        void initialize()

        return () => {

            isMounted = false
        }

    }, [attempt])

    const retry = useCallback(() => {

        setAttempt(previous => previous + 1)

    }, [])

    return {

        isHydrated,

        isLoading,

        error,

        retry
    }
}

export {
    useHydration
}
