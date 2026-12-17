
type User = {
    id: string
    name: string
    email: string
    passwordHash: string
    passwordSalt: string
    createdAt: string
}

type RegisterInput = {
    name: string
    email: string
    password: string
    confirmPassword: string
}

type LoginInput = {
    email: string
    password: string
}

type SessionUser = Omit<
    User,
    "passwordHash" | "passwordSalt"
>

export type {
    User,
    RegisterInput,
    LoginInput,
    SessionUser
}
