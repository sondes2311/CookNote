
import React from "react"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import Text from "@/components/atomic-design/atoms/Text"

function ShoppingScreen() {

    return (
        <AppLayout
            title="Mes courses"
            subtitle="Organisez vos achats"
            scrollable
        >

            <Text>
                Votre liste de courses.
            </Text>

        </AppLayout>
    )
}

export default ShoppingScreen
