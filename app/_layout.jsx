import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { SplashScreenController } from '@/components/splash-screen-controller'
import { useAuthContext } from '@/hooks/use-auth-context'
import AuthProvider from '@/providers/auth-provider'

const RootNavigator = () => {
    const { isLoggedIn } = useAuthContext()

    return (
        <Stack screenOptions={{
            headerStyle: { backgroundColor: '#c3e07f' },
            headerTintColour: '#333'
        }}>
            <Stack.Protected Guard={isLoggedIn}>
                <Stack.Screen name="home" options={{ title: 'Trailscape' }}></Stack.Screen>
            </Stack.Protected>
            <Stack.Protected Guard={!isLoggedIn}>
                <Stack.Screen name="index" options={{ title: 'Trailscape' }}></Stack.Screen>
                <Stack.Screen name="register" options={{ title: 'Register', headerShown: false }}></Stack.Screen>
                <Stack.Screen name="login" options={{ title: 'Welcome Back' }}></Stack.Screen>
            </Stack.Protected>
        </Stack>
    )
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <SplashScreenController />
      <RootNavigator />
      <StatusBar style="auto" />
    </AuthProvider>
  )
}