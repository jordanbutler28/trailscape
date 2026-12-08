import React, { Component } from 'react'
import { View, Text, Image, StyleSheet, useWindowDimensions, TextInput } from 'react-native';
import brandImage from '../assets/placeholderBrandImage.jpg'
import { Link } from 'expo-router'

const Register = () => {
    const { height } = useWindowDimensions();

    return (
        <View style={styles.container}>
            <Image
                source={brandImage}
                style={{
                    alignSelf: 'stretch',
                    width: '100%',
                    height: '60%',
                }}
            />

            <Text style={styles.title}>Register</Text>

            <TextInput
                style={styles.input}
                placeholder="username"
            >
            </TextInput>
            <TextInput
                style={styles.input}
                placeholder="email"
            >
            </TextInput>
            <TextInput
                style={styles.input}
                placeholder="password"
            >
            </TextInput>

        </View>
    );
};

export default Register;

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
});