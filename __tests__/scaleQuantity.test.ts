import {
    scaleQuantity
} from "../src/utils/scaleQuantity"

describe("scaleQuantity", () => {

    test("double les quantités", () => {

        expect(scaleQuantity(200, 2, 4))
            .toBe(400)
    })

    test("divise les quantités", () => {

        expect(scaleQuantity(200, 4, 2))
            .toBe(100)
    })

    test("conserve les quantités", () => {

        expect(scaleQuantity(200, 2, 2))
            .toBe(200)
    })

    test("refuse une quantité négative", () => {

        expect(() => scaleQuantity(-200, 2, 4))
            .toThrow()
    })

    test("refuse zéro portion", () => {

        expect(() => scaleQuantity(200, 2, 0))
            .toThrow()
    })

    test("refuse plus de huit portions", () => {

        expect(() => scaleQuantity(200, 2, 9))
            .toThrow()
    })
})