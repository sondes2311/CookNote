import React from "react"

import {
    ActivityIndicator,
    Button,
    Text
} from "react-native"

import ReactTestRenderer from "react-test-renderer"

import BootSplash from "react-native-bootsplash"

import App from "../App"

import RootNavigator from "../src/navigation/RootNavigator"

import { useHydration } from "../src/hooks/useHydration"

// Simulation du splash screen natif

jest.mock("react-native-bootsplash", () => ({
    __esModule: true,
    default: {
        hide: jest.fn().mockResolvedValue(undefined)
    }
}))

// Simulation du SafeAreaProvider

jest.mock("react-native-safe-area-context", () => ({
    SafeAreaProvider: ({
        children
    }: {
        children: React.ReactNode
    }) => children
}))

// Simulation du thème

jest.mock("../src/theme/ThemeContext", () => ({
    ThemeProvider: ({
        children
    }: {
        children: React.ReactNode
    }) => children
}))

// Simulation des dialogues

jest.mock("../src/context/DialogContext", () => ({
    DialogProvider: ({
        children
    }: {
        children: React.ReactNode
    }) => children
}))

// Simulation de la navigation

jest.mock("../src/navigation/RootNavigator", () => ({
    __esModule: true,
    default: () => null
}))

// Simulation de la réhydratation des stores

jest.mock("../src/hooks/useHydration", () => ({
    useHydration: jest.fn()
}))

const mockUseHydration = jest.mocked(useHydration)

describe("CookNote - Démarrage", () => {

    let renderer: ReturnType<
        typeof ReactTestRenderer.create
    > | undefined

    beforeEach(() => {

        jest.clearAllMocks()
    })

    afterEach(async () => {

        await ReactTestRenderer.act(async () => {

            renderer?.unmount()
        })

        renderer = undefined
    })

    test("affiche le chargement pendant la réhydratation", async () => {
mockUseHydration.mockReturnValue({
    isHydrated: false,
    isLoading: true,
    error: null,
    retry: jest.fn()
})

        await ReactTestRenderer.act(async () => {

            renderer = ReactTestRenderer.create(
                <App />
            )
        })

        expect(
            renderer?.root.findAllByType(ActivityIndicator)
        ).toHaveLength(1)

        expect(
            renderer?.root.findAllByType(RootNavigator)
        ).toHaveLength(0)
    })

    test("affiche la navigation après la réhydratation", async () => {
mockUseHydration.mockReturnValue({
    isHydrated: true,
    isLoading: false,
    error: null,
    retry: jest.fn()
})
        await ReactTestRenderer.act(async () => {

            renderer = ReactTestRenderer.create(
                <App />
            )
        })

        expect(
            renderer?.root.findAllByType(RootNavigator)
        ).toHaveLength(1)

        expect(
            renderer?.root.findAllByType(ActivityIndicator)
        ).toHaveLength(0)
    })

    test("affiche une erreur et permet de réessayer", async () => {

        const retry = jest.fn()

        const message = "Erreur de chargement"

        mockUseHydration.mockReturnValue({
            isHydrated: false,
            isLoading: false,
            error: message,
            retry
        })

        await ReactTestRenderer.act(async () => {

            renderer = ReactTestRenderer.create(
                <App />
            )
        })

        const messages = renderer?.root
            .findAllByType(Text)
            .map(element => element.props.children)

        expect(messages).toContain(message)

        expect(BootSplash.hide).toHaveBeenCalledWith({
            fade: true
        })

        const button = renderer?.root.findByType(Button)

        await ReactTestRenderer.act(async () => {

            button?.props.onPress()
        })

        expect(retry).toHaveBeenCalledTimes(1)
    })
})