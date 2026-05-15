import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { AlbumOpenScreen } from '@/screens/AlbumOpenScreen';
import { AppSplashScreen } from '@/screens/AppSplashScreen';
import { InventoryVaultScreen } from '@/screens/InventoryVaultScreen';
import { LobbyScreen } from '@/screens/LobbyScreen';
import { PackOpeningScreen } from '@/screens/PackOpeningScreen';
import { RoadTo100Screen } from '@/screens/RoadTo100Screen';

type Screen = 'lobby' | 'pack' | 'album' | 'road' | 'inventory';

export default function App() {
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

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#08080f'
  }
});
