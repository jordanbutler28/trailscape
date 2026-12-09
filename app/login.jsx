import { useState } from 'react'
import { View, Text, StyleSheet, TextInput, Pressable, Alert } from 'react-native';
import { supabase } from '@/lib/supabase.ts'

const Login = () => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleLogin() {
        setLoading(true)
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        setLoading(false)
        if (error) Alert.alert('Login failed', error.message)
    }

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Log In</Text>

            <TextInput
                style={styles.input}
                placeholder="email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
            >
            </TextInput>
            <TextInput
                style={styles.input}
                placeholder="password"
                value={password}
                onChangeText={setPassword}
                autoCapitalize="none"
            >
            </TextInput>

            <Pressable style={styles.button} onPress={handleLogin} disabled={loading}>
                <Text style={styles.buttonText}>{loading ? 'Logging in...' : 'Continue'}</Text>
            </Pressable>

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
    },
    buttonText: { 
        textAlign: 'center' 
    },
});