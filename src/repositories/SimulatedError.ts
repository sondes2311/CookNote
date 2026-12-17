class SimulatedError extends Error {
    constructor() {
        super(
            "Une erreur simulée est survenue. Veuillez réessayer."
        )

        this.name = "SimulatedError"
    }
}

export {
    SimulatedError
}