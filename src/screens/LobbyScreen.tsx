import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { useEffect } from 'react';
import { GameButton } from '@/components/GameButton';
import { Pack } from '@/components/Pack';
import { ParticleField } from '@/components/ParticleField';
import { gameColors } from '@/theme/rarityTheme';
import { useHaptics } from '@/hooks/useHaptics';

type LobbyScreenProps = {
  onOpenPack: () => void;
};

export function LobbyScreen({ onOpenPack }: LobbyScreenProps) {
  const haptics = useHaptics();
  const glow = useSharedValue(0.72);

  useEffect(() => {
    glow.value = withRepeat(withSequence(withTiming(1, { duration: 1100 }), withTiming(0.62, { duration: 1100 })), -1);
  }, [glow]);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glow.value,
    transform: [{ scale: 0.96 + glow.value * 0.08 }]
  }));

  const openPack = () => {
    haptics.light();
    onOpenPack();
  };

  return (
    <LinearGradient colors={[gameColors.backgroundTop, gameColors.backgroundMid, gameColors.backgroundBottom]} style={styles.screen}>
      <ParticleField intensity="medium" />
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>TEMPORADA NEON</Text>
          <Text adjustsFontSizeToFit numberOfLines={2} style={styles.title}>
            Ultimate Sticker Arena
          </Text>
        </View>

        <View style={styles.hero}>
          <Animated.View style={[styles.heroGlow, glowStyle]} />
          <Pack state="idle" />
        </View>

        <View style={styles.progressPanel}>
          <View style={styles.progressItem}>
            <Text style={styles.progressValue}>1/120</Text>
            <Text style={styles.progressLabel}>Coleção</Text>
          </View>
          <View style={styles.progressItem}>
            <Text style={styles.progressValue}>1/12</Text>
            <Text style={styles.progressLabel}>Lendárias</Text>
          </View>
          <View style={styles.progressItem}>
            <Text style={styles.progressValue}>0</Text>
            <Text style={styles.progressLabel}>Pacotes abertos</Text>
          </View>
        </View>

        <GameButton
          label="ABRIR PACOTINHO"
          onPress={openPack}
          icon={<Ionicons name="flash" size={22} color="#1b1004" />}
          style={styles.cta}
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
    paddingHorizontal: 22,
    paddingTop: 16,
    paddingBottom: 28,
    justifyContent: 'space-between'
  },
  header: {
    alignItems: 'center',
    marginTop: 6
  },
  eyebrow: {
    color: gameColors.gold,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0
  },
  title: {
    marginTop: 8,
    color: gameColors.text,
    fontSize: 35,
    lineHeight: 39,
    fontWeight: '900',
    textAlign: 'center',
    textShadowColor: 'rgba(255, 211, 106, 0.42)',
    textShadowRadius: 18,
    letterSpacing: 0
  },
  hero: {
    minHeight: 320,
    alignItems: 'center',
    justifyContent: 'center'
  },
  heroGlow: {
    position: 'absolute',
    width: 270,
    height: 270,
    borderRadius: 135,
    backgroundColor: 'rgba(255, 211, 106, 0.18)'
  },
  progressPanel: {
    flexDirection: 'row',
    gap: 10,
    borderRadius: 18,
    padding: 12,
    backgroundColor: gameColors.panel,
    borderWidth: 1,
    borderColor: gameColors.panelStroke
  },
  progressItem: {
    flex: 1,
    minHeight: 66,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.055)'
  },
  progressValue: {
    color: gameColors.gold,
    fontWeight: '900',
    fontSize: 18
  },
  progressLabel: {
    marginTop: 4,
    color: gameColors.muted,
    fontWeight: '800',
    fontSize: 10,
    textAlign: 'center'
  },
  cta: {
    width: '100%',
    marginTop: 18
  }
});
