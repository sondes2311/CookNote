import type {
    JournalEntry
} from "@/types/JournalEntry"

type JournalEntryCardProps = {

    entry: JournalEntry

    onPress: (
        entryId: string
    ) => void
}

export type {
    JournalEntryCardProps
}