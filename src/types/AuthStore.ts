
import type {
    User,
    SessionUser,
    RegisterInput,
    LoginInput
} from "@/types/User"

import type {
    AsyncStatus
} from "@/types/AsyncStatus"

type AuthState = {

    users: User[]

    session: SessionUser | null

    status: AsyncStatus

    error: string | null
}

type AuthActions = {

    register: (
        input: RegisterInput
    ) => Promise<boolean>

    login: (
        input: LoginInput
    ) => Promise<boolean>

    logout: () => void

    clearError: () => void
}

type AuthStore = AuthState & AuthActions

type AuthPersistedState = Pick<
    AuthState,
    "users" | "session"
>

export type {
    AuthState,
    AuthActions,
    AuthStore,
    AuthPersistedState
}
