import React, { Component } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Stack } from 'expo-router'

const RootLayout = () => {
    return (
        <Stack screenOptions={{
            headerStyle: {backgroundColor: '#c3e07f'},
            headerTintColour: '#333'
        }}>
            <Stack.Screen name="index" options={{title: 'Trailscape'}}></Stack.Screen>
            <Stack.Screen name="register" options={{title: 'Register', headerShown: false}}></Stack.Screen>
            <Stack.Screen name="login" options={{title: 'Welcome Back'}}></Stack.Screen>
        </Stack>
    )
  }

export default RootLayout