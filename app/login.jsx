import React, { Component } from 'react'
import { View, Text, Image, StyleSheet, useWindowDimensions, TextInput } from 'react-native';
import brandImage from '../assets/placeholderBrandImage.jpg'
import { Link } from 'expo-router'

const Login = () => {

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Log In</Text>

            <TextInput
                style={styles.input}
                placeholder="username or email"
            >
            </TextInput>
            <TextInput
                style={styles.input}
                placeholder="password"
            >
            </TextInput>

            <Link href="/" style={styles.button}>Continue</Link>

        </View>
    );
};

export default Login;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center'
    },
    title: {
        fontWeight: 'bold',
        fontSize: 18,
        marginTop: 15,
        marginBottom: 5,
        textAlign: 'center',
    },
    input: {
        height: 40,
        width: 300,
        margin: 10,
        borderWidth: 1,
        padding: 10,
    },
    button: {
        textAlign: 'center',
        backgroundColor: '#c3e07f',
        padding: 15,
        borderRadius: 5,
        margin: 10,
        width: 190
    }
});