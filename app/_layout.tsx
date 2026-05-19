import { Stack, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { colors } from '../src/theme';

function AppStatusBar() {
  const segments = useSegments();
  const inTabs = segments[0] === '(tabs)';
  return <StatusBar style={inTabs ? 'dark' : 'light'} />;
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppStatusBar />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.navy },
          headerTintColor: colors.textOnDark,
          headerTitleStyle: { fontWeight: '700', fontSize: 17 },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.bg },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="articulo-form"
          options={{ title: 'Artículo', presentation: 'modal' }}
        />
        <Stack.Screen
          name="participante-form"
          options={{ title: 'Participante', presentation: 'modal' }}
        />
        <Stack.Screen
          name="cuota-form"
          options={{ title: 'Registrar aporte', presentation: 'modal' }}
        />
        <Stack.Screen
          name="consejo-diario"
          options={{ headerShown: false, presentation: 'modal' }}
        />
        <Stack.Screen
          name="nota-form"
          options={{ title: 'Apunte', presentation: 'modal' }}
        />
      </Stack>
    </SafeAreaProvider>
  );
}
