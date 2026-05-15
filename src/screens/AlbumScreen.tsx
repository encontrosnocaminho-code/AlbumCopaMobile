import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AlbumGrid } from '@/components/AlbumGrid';
import { GameButton } from '@/components/GameButton';
import { ParticleField } from '@/components/ParticleField';
import { gameColors } from '@/theme/rarityTheme';

type AlbumScreenProps = {
  onBack: () => void;
};

export function AlbumScreen({ onBack }: AlbumScreenProps) {
  return (
    <LinearGradient colors={[gameColors.backgroundTop, '#101522', gameColors.backgroundBottom]} style={styles.screen}>
      <ParticleField intensity="low" />
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.title}>Meu Álbum</Text>
          <Text style={styles.subtitle}>Coleção Global Stars</Text>
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <AlbumGrid />
        </ScrollView>

        <GameButton
          label="VOLTAR"
          variant="dark"
          onPress={onBack}
          icon={<Ionicons name="arrow-back" size={21} color={gameColors.text} />}
          style={styles.button}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1
  },
  safe: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 22
  },
  header: {
    alignItems: 'center',
    marginBottom: 14
  },
  title: {
    color: gameColors.text,
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 0
  },
  subtitle: {
    marginTop: 4,
    color: gameColors.gold,
    fontSize: 14,
    fontWeight: '900'
  },
  content: {
    paddingVertical: 10,
    alignItems: 'center'
  },
  button: {
    width: '100%',
    marginTop: 12
  }
});
