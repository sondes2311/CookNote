
import React from "react"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import Text from "@/components/atomic-design/atoms/Text"

function JournalScreen() {

    return (
        <AppLayout
            title="Mon carnet"
            subtitle="Vos expériences culinaires"
            scrollable
        >

            <Text>
                Retrouvez les recettes que vous avez cuisinées.
            </Text>

        </AppLayout>
    )
}

export default JournalScreen
