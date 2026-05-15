import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { AlbumOpenScreen } from '@/screens/AlbumOpenScreen';
import { AppSplashScreen } from '@/screens/AppSplashScreen';
import { AuthScreen } from '@/screens/AuthScreen';
import { InventoryVaultScreen } from '@/screens/InventoryVaultScreen';
import { LobbyScreen } from '@/screens/LobbyScreen';
import { PackOpeningScreen } from '@/screens/PackOpeningScreen';
import { RoadTo100Screen } from '@/screens/RoadTo100Screen';
import { AuthProvider, useAuth } from '@/hooks/useAuth';
import { gameColors } from '@/theme/rarityTheme';

type Screen = 'lobby' | 'pack' | 'album' | 'road' | 'inventory';

function AppContent() {
  const { session, initializing, signOut } = useAuth();
  const [loading, setLoading] = useState(true);
  const [screen, setScreen] = useState<Screen>('album');

  if (loading) {
    return (
      <GestureHandlerRootView style={styles.root}>
        <StatusBar hidden />
        <AppSplashScreen onFinish={() => setLoading(false)} />
      </GestureHandlerRootView>
    );
  }

  if (initializing) {
    return (
      <GestureHandlerRootView style={styles.root}>
        <StatusBar style="light" />
        <View style={styles.authLoading}>
          <ActivityIndicator color={gameColors.gold} size="large" />
        </View>
      </GestureHandlerRootView>
    );
  }

  if (!session) {
    return (
      <GestureHandlerRootView style={styles.root}>
        <StatusBar style="light" />
        <AuthScreen />
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <StatusBar style="light" />
      {screen === 'lobby' ? <LobbyScreen onOpenPack={() => setScreen('pack')} /> : null}
      {screen === 'pack' ? <PackOpeningScreen onContinue={() => setScreen('album')} onAlbum={() => setScreen('album')} /> : null}
      {screen === 'album' ? (
        <AlbumOpenScreen
          onBack={() => setScreen('lobby')}
          onOpenPack={() => setScreen('pack')}
          onRoadTo100={() => setScreen('road')}
          onInventory={() => setScreen('inventory')}
          onSignOut={signOut}
        />
      ) : null}
      {screen === 'road' ? (
        <RoadTo100Screen
          onBack={() => setScreen('album')}
          onAlbum={() => setScreen('album')}
          onOpenPack={() => setScreen('pack')}
          onInventory={() => setScreen('inventory')}
        />
      ) : null}
      {screen === 'inventory' ? (
        <InventoryVaultScreen
          onBack={() => setScreen('album')}
          onAlbum={() => setScreen('album')}
          onOpenPack={() => setScreen('pack')}
          onRoadTo100={() => setScreen('road')}
        />
      ) : null}
    </GestureHandlerRootView>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#08080f'
  },
  authLoading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  }
});
