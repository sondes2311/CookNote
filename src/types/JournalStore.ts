
import type {
    JournalEntry,
    JournalEntryInput
} from "@/types/JournalEntry"

type JournalState = {

    entries: Record<string, JournalEntry[]>
}

type JournalActions = {

    addEntry: (
        input: JournalEntryInput
    ) => JournalEntry

    updateEntry: (
        id: string,
        input: Partial<JournalEntryInput>
    ) => boolean

    deleteEntry: (
        id: string
    ) => boolean

    getEntries: () => JournalEntry[]

    getEntryById: (
        id: string
    ) => JournalEntry | undefined

    getAverageRating: () => number

    getCookedCount: () => number
}

type JournalStore =
    JournalState & JournalActions

type JournalPersistedState = Pick<
    JournalState,
    "entries"
>

export type {
    JournalState,
    JournalActions,
    JournalStore,
    JournalPersistedState
}
