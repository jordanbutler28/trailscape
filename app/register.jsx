import { useState } from 'react'
import { View, Text, Image, StyleSheet, Pressable, TextInput } from 'react-native';
import brandImage from '@/assets/placeholderBrandImage.jpg'
import { supabase } from '@/lib/supabase.ts'

const Register = () => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleSignUp() {
        setLoading(true)
        const { error } = await supabase.auth.signUp({ email, password })
        setLoading(false)
        if (error) Alert.alert('Sign-up failed', error.message)
    }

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

            <Pressable style={styles.button} onPress={handleSignUp} disabled={loading}>
                <Text style={styles.buttonText}>{loading ? 'Creating account...' : 'Sign up'}</Text>
            </Pressable>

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
    button: { 
        backgroundColor: '#c3e07f', 
        padding: 15, 
        borderRadius: 5, 
        margin: 10, 
        width: 190 },
    buttonText: { 
        textAlign: 'center' 
    },
});