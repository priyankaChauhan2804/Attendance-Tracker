import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'

const AdminTabsLayout = () => {
    return (
        <Tabs
            screenOptions={{
                tabBarStyle: {
                    backgroundColor: "#1e293b",
                    borderTopWidth: 1,
                    borderTopColor: "yellow",
                    height: 90,
                    paddingBottom: 30,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: 600
                },
                headerShown: false
            }}
        >
            <Tabs.Screen
                name='index'
                options={{
                    title: 'Dashboard',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='grid-outline' size={size} color={color} />
                    )
                }}
            />

            <Tabs.Screen
                name='settings'
                options={{
                    title: 'Settings',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='cog-outline' size={size} color={color} />
                    )
                }}
            />
        </Tabs>

    )
}

export default AdminTabsLayout
