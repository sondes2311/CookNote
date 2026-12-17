
import React from "react"

import AppLayout from "@/components/atomic-design/templates/AppLayout"

import Text from "@/components/atomic-design/atoms/Text"

function MyRecipesScreen() {

    return (
        <AppLayout
            title="Mes recettes"
            subtitle="Vos favoris et recettes personnelles"
            scrollable
        >

            <Text>
                Retrouvez vos recettes préférées.
            </Text>

        </AppLayout>
    )
}

export default MyRecipesScreen
