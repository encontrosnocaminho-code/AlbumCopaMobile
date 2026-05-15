import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming
} from 'react-native-reanimated';
import { StickerCardData } from '@/data/mockCards';
import { gameColors } from '@/theme/rarityTheme';
import { GameButton } from './GameButton';
import { ParticleField } from './ParticleField';
import { StickerCard } from './StickerCard';

type LegendaryRevealProps = {
  visible: boolean;
  card: StickerCardData;
  onAlbum: () => void;
  onContinue: () => void;
};

export function LegendaryReveal({ visible, card, onAlbum, onContinue }: LegendaryRevealProps) {
  const scale = useSharedValue(0.74);
  const title = useSharedValue(0);

  useEffect(() => {
    if (!visible) return;

    scale.value = withSequence(
      withTiming(1.14, { duration: 280 }),
      withSpring(1, { damping: 10, stiffness: 120 })
    );
    title.value = withDelay(220, withTiming(1, { duration: 500 }));
  }, [scale, title, visible]);

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  const titleStyle = useAnimatedStyle(() => ({
    opacity: title.value,
    transform: [{ translateY: (1 - title.value) * 18 }]
  }));

  return (
    <Modal animationType="fade" transparent visible={visible}>
      <View style={styles.overlay}>
        <ParticleField intensity="legendary" burst />
        <LinearGradient colors={['rgba(255, 211, 106, 0.24)', 'rgba(4, 4, 8, 0.96)']} style={StyleSheet.absoluteFill} />
        <Animated.View style={[styles.titleBlock, titleStyle]}>
          <Text adjustsFontSizeToFit numberOfLines={2} style={styles.title}>
            FIGURINHA LENDÁRIA ENCONTRADA!
          </Text>
          <Text style={styles.subtitle}>Você conseguiu uma figurinha extremamente rara!</Text>
        </Animated.View>

        <Animated.View style={[styles.cardWrap, cardStyle]}>
          <StickerCard card={card} revealed compact />
        </Animated.View>

        <View style={styles.actions}>
          <GameButton label="VER NO ÁLBUM" onPress={onAlbum} variant="dark" style={styles.actionButton} />
          <GameButton label="CONTINUAR" onPress={onContinue} style={styles.actionButton} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#030308',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 34
  },
  titleBlock: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 12
  },
  title: {
    color: gameColors.gold,
    fontSize: 29,
    lineHeight: 34,
    fontWeight: '900',
    textAlign: 'center',
    textShadowColor: 'rgba(255,211,106,0.82)',
    textShadowRadius: 18,
    letterSpacing: 0
  },
  subtitle: {
    marginTop: 8,
    color: gameColors.text,
    fontWeight: '700',
    fontSize: 14,
    textAlign: 'center'
  },
  cardWrap: {
    width: 236,
    height: 342,
    marginVertical: 16
  },
  actions: {
    width: '100%',
    maxWidth: 360,
    gap: 12,
    marginTop: 18
  },
  actionButton: {
    width: '100%'
  }
});
