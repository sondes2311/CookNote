
import React from "react"

import {
    createNativeStackNavigator
} from "@react-navigation/native-stack"

import type {
    JournalStackParamList
} from "@/types/Navigation"

import JournalScreen from "@/screens/journal/JournalScreen"

import JournalFormScreen from "@/screens/journal/JournalFormScreen"

import JournalDetailScreen from "@/screens/journal/JournalDetailScreen"

const Stack =
    createNativeStackNavigator<JournalStackParamList>()

function JournalNavigator() {

    return (
        <Stack.Navigator
            initialRouteName="Journal"
            screenOptions={{
                headerShown: false
            }}
        >

            <Stack.Screen
                name="Journal"
                component={JournalScreen}
            />

            <Stack.Screen
                name="JournalForm"
                component={JournalFormScreen}
            />

            <Stack.Screen
                name="JournalDetail"
                component={JournalDetailScreen}
            />

        </Stack.Navigator>
    )
}

export default JournalNavigator
