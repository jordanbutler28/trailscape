import React, { Component } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Link } from 'expo-router'

const Testing = () => {
    return (
      <View style={styles.container}>
        <Text style={styles.title}> Welcome to Trailscape </Text>

        <Link href="/register" style={styles.button}>Sign-up with Email</Link>
        <Link href="/login" style={styles.button}>Login</Link>

      </View>
    )
}

export default Testing

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    title: {
        fontWeight: 'bold',
        fontSize: 18,
        marginBottom: 5
    },
    button: {
        textAlign: 'center',
        backgroundColor: '#c3e07f',
        padding: 15,
        borderRadius: 5,
        margin: 10,
        width: 190
    }
})