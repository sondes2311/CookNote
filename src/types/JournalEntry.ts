
type Rating = 1 | 2 | 3 | 4 | 5

type JournalEntry = {

    id: string

    userId: string

    recipeId: string

    recipeTitle: string

    photoUri: string

    date: string

    rating: Rating

    comment: string

    createdAt: string

    updatedAt?: string
}

type JournalEntryInput = Omit<
    JournalEntry,
    "id" | "userId" | "createdAt" | "updatedAt"
>

export type {
    Rating,
    JournalEntry,
    JournalEntryInput
}
