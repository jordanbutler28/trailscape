import React, { Component } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Link } from 'expo-router'

const Register = () => {
    return (
      <View style={styles.container}>
        <Text style={styles.title}> Register Here </Text>

        <Link href="/" style={styles.button}>Home</Link>

      </View>
    )
  }

export default Register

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
        backgroundColor: '#b4ee99',
        padding: 15,
        borderRadius: 5,
        margin: 10,
    }
})