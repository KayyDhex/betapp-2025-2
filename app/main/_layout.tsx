import { DataProvider } from '@/contexts/DataContext'
import { Stack } from 'expo-router'
import React from 'react'

export default function Layout() {
    return (
        <DataProvider>
            <Stack
                screenOptions={{
                    headerShown: false
                }}
            >
                <Stack.Screen
                    name="chats"
                />
                <Stack.Screen
                    name='(tabs)'
                />
            </Stack>
        </DataProvider>
    )
}