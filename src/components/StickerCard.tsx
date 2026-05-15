import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming
} from 'react-native-reanimated';
import { StickerCardData } from '@/data/mockCards';
import { rarityTheme } from '@/theme/rarityTheme';

type StickerCardProps = {
  card: StickerCardData;
  index?: number;
  revealed: boolean;
  disabled?: boolean;
  compact?: boolean;
  onReveal?: (card: StickerCardData) => void;
};

export function StickerCard({ card, index = 0, revealed, disabled, compact = false, onReveal }: StickerCardProps) {
  const theme = rarityTheme[card.rarity];
  const entrance = useSharedValue(0);
  const flip = useSharedValue(revealed ? 1 : 0);

  useEffect(() => {
    entrance.value = withDelay(index * 110, withSpring(1, { damping: 13, stiffness: 100 }));
  }, [entrance, index]);

  useEffect(() => {
    flip.value = withTiming(revealed ? 1 : 0, { duration: 520 });
  }, [flip, revealed]);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: entrance.value,
    transform: [
      { translateY: interpolate(entrance.value, [0, 1], [28, 0]) },
      { scale: interpolate(entrance.value, [0, 1], [0.86, 1]) },
      { rotateZ: `${compact ? 0 : (index - 2) * 3}deg` }
    ]
  }));

  const frontStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 900 }, { rotateY: `${interpolate(flip.value, [0, 1], [180, 360])}deg` }]
  }));

  const backStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 900 }, { rotateY: `${interpolate(flip.value, [0, 1], [0, 180])}deg` }]
  }));

  return (
    <Animated.View style={[styles.wrapper, compact && styles.compactWrapper, containerStyle]}>
      <Pressable disabled={disabled || revealed || compact} onPress={() => onReveal?.(card)} style={styles.pressable}>
        <Animated.View style={[styles.face, styles.backFace, backStyle]}>
          <LinearGradient colors={['#1a1425', '#322042', '#080810']} style={styles.fullFace}>
            <View style={styles.backGlow} />
            <Text style={styles.backTitle}>USA</Text>
            <Text style={styles.backText}>STICKER</Text>
          </LinearGradient>
        </Animated.View>

        <Animated.View style={[styles.face, frontStyle]}>
          <View style={[styles.artFace, { borderColor: theme.primary, shadowColor: theme.primary }]}>
            <Image source={card.image} resizeMode="cover" style={styles.artImage} />
            <LinearGradient
              colors={['rgba(255,255,255,0.34)', 'rgba(255,255,255,0)', 'rgba(0,0,0,0.12)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
          </View>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: 132,
    height: 202,
    marginHorizontal: -2,
    marginVertical: 8
  },
  compactWrapper: {
    width: '100%',
    height: '100%',
    marginHorizontal: 0,
    marginVertical: 0
  },
  pressable: {
    flex: 1
  },
  face: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.32)',
    backfaceVisibility: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.48,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 7
  },
  backFace: {
    zIndex: 2
  },
  fullFace: {
    flex: 1,
    padding: 10,
    alignItems: 'center'
  },
  artFace: {
    flex: 1,
    overflow: 'hidden',
    borderWidth: 2,
    borderRadius: 16,
    shadowOpacity: 0.72,
    shadowRadius: 18,
    elevation: 9,
    backgroundColor: '#09070f'
  },
  artImage: {
    width: '100%',
    height: '100%'
  },
  backGlow: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(255, 211, 106, 0.18)',
    position: 'absolute',
    top: 46
  },
  backTitle: {
    marginTop: 48,
    color: '#ffd36a',
    fontWeight: '900',
    fontSize: 34,
    letterSpacing: 0
  },
  backText: {
    marginTop: 6,
    color: 'rgba(255,255,255,0.68)',
    fontWeight: '900',
    fontSize: 13,
    letterSpacing: 0
  }
});
