import { View, Text, StyleSheet } from 'react-native'
import { useAuthContext } from '@/hooks/use-auth-context'
import SignOutButton from '@/components/sign-out-button'

const Home = () => {
    const { claims, profile } = useAuthContext()
    return (
        <View style={styles.container}>
            <Text style={styles.title}> Welcome to Trailscape User!</Text>
        <SignOutButton />
        </View>
    )
}

export default Home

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
})