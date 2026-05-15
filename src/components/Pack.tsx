import { LinearGradient } from 'expo-linear-gradient';
import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { mockCards } from '@/data/mockCards';
import { gameColors } from '@/theme/rarityTheme';

type PackProps = {
  state: 'idle' | 'shaking' | 'opening';
  onPress?: () => void;
};

type JumpingStickerProps = {
  active: boolean;
  image: ImageSourcePropType;
  index: number;
};

function JumpingSticker({ active, image, index }: JumpingStickerProps) {
  const jump = useSharedValue(0);

  useEffect(() => {
    jump.value = active
      ? withDelay(index * 80, withSpring(1, { damping: 9, stiffness: 110 }))
      : withTiming(0, { duration: 120 });
  }, [active, index, jump]);

  const style = useAnimatedStyle(() => {
    const spread = (index - 2) * 34;
    return {
      opacity: jump.value,
      transform: [
        { translateX: interpolate(jump.value, [0, 1], [0, spread]) },
        { translateY: interpolate(jump.value, [0, 1], [32, -132 - Math.abs(index - 2) * 10]) },
        { rotateZ: `${interpolate(jump.value, [0, 1], [0, (index - 2) * 9])}deg` },
        { scale: interpolate(jump.value, [0, 1], [0.54, 0.9]) }
      ]
    };
  });

  return (
    <Animated.View style={[styles.jumpingSticker, style]}>
      <Image source={image} resizeMode="cover" style={styles.jumpingImage} />
    </Animated.View>
  );
}

function SlashSpark({ active, index }: { active: boolean; index: number }) {
  const spark = useSharedValue(0);

  useEffect(() => {
    spark.value = active
      ? withDelay(90 + index * 16, withTiming(1, { duration: 260 }))
      : withTiming(0, { duration: 80 });
  }, [active, index, spark]);

  const style = useAnimatedStyle(() => {
    const side = index % 2 === 0 ? -1 : 1;
    const distance = 18 + (index % 5) * 7;

    return {
      opacity: interpolate(spark.value, [0, 0.35, 1], [0, 1, 0]),
      transform: [
        { translateX: interpolate(spark.value, [0, 1], [0, side * distance]) },
        { translateY: interpolate(spark.value, [0, 1], [0, -distance * 0.8]) },
        { scale: interpolate(spark.value, [0, 0.35, 1], [0.4, 1, 0.1]) }
      ]
    };
  });

  return <Animated.View style={[styles.slashSpark, style]} />;
}

export function Pack({ state, onPress }: PackProps) {
  const pulse = useSharedValue(1);
  const tear = useSharedValue(0);
  const shake = useSharedValue(0);
  const slash = useSharedValue(0);
  const impact = useSharedValue(0);
  const opening = state === 'opening';
  const slicing = state === 'shaking' || state === 'opening';

  useEffect(() => {
    pulse.value = withRepeat(withSequence(withTiming(1.06, { duration: 900 }), withTiming(1, { duration: 900 })), -1);
  }, [pulse]);

  useEffect(() => {
    if (state === 'idle') {
      tear.value = withTiming(0, { duration: 220 });
      shake.value = withTiming(0, { duration: 120 });
      slash.value = withTiming(0, { duration: 80 });
      impact.value = withTiming(0, { duration: 80 });
      return;
    }

    if (state === 'shaking') {
      tear.value = withDelay(115, withTiming(0.92, { duration: 150 }));
      slash.value = withSequence(withTiming(1, { duration: 180 }), withTiming(0, { duration: 170 }));
      impact.value = withSequence(withDelay(110, withTiming(1, { duration: 70 })), withTiming(0, { duration: 240 }));
      shake.value = withRepeat(
        withSequence(withTiming(-1.8, { duration: 28 }), withTiming(1.8, { duration: 28 }), withTiming(0, { duration: 28 })),
        3,
        false
      );
      return;
    }

    tear.value = withSpring(1, { damping: 8, stiffness: 160 });
    impact.value = withSequence(withTiming(0.85, { duration: 80 }), withTiming(0, { duration: 260 }));
    shake.value = withTiming(0, { duration: 120 });
  }, [impact, shake, slash, state, tear]);

  const wrapStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }, { rotateZ: `${shake.value}deg` }]
  }));

  const flapStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(tear.value, [0, 1], [0, -24]) },
      { translateY: interpolate(tear.value, [0, 1], [0, -78]) },
      { rotateZ: `${interpolate(tear.value, [0, 1], [0, -29])}deg` },
      { scaleX: interpolate(tear.value, [0, 1], [1, 1.08]) }
    ]
  }));

  const tearGlowStyle = useAnimatedStyle(() => ({
    opacity: interpolate(tear.value, [0, 0.3, 1], [0, 0.7, 1]),
    transform: [{ scaleX: interpolate(tear.value, [0, 1], [0.4, 1.08]) }]
  }));

  const slashStyle = useAnimatedStyle(() => ({
    opacity: interpolate(slash.value, [0, 0.12, 0.72, 1], [0, 1, 1, 0]),
    transform: [
      { translateX: interpolate(slash.value, [0, 1], [-160, 150]) },
      { translateY: interpolate(slash.value, [0, 1], [22, -62]) },
      { rotateZ: '-18deg' },
      { scaleX: interpolate(slash.value, [0, 0.4, 1], [0.25, 1.25, 0.72]) }
    ]
  }));

  const impactStyle = useAnimatedStyle(() => ({
    opacity: interpolate(impact.value, [0, 0.35, 1], [0, 1, 0]),
    transform: [{ scale: interpolate(impact.value, [0, 1], [0.62, 1.45]) }]
  }));

  return (
    <Animated.View style={[styles.wrap, wrapStyle]}>
      <Pressable disabled={!onPress} onPress={onPress} style={styles.pressable}>
        <View style={styles.glow} />
        <Animated.View pointerEvents="none" style={[styles.impactFlash, impactStyle]} />
        <Animated.View pointerEvents="none" style={[styles.slash, slashStyle]} />
        {Array.from({ length: 18 }, (_, index) => (
          <SlashSpark key={index} active={slicing} index={index} />
        ))}
        {mockCards.map((card, index) => (
          <JumpingSticker key={card.id} active={opening} image={card.image} index={index} />
        ))}

        <View style={styles.packShell}>
          <LinearGradient colors={['#ffd878', '#c98925', '#5e2c0b']} style={styles.packBody}>
            <View style={styles.shine} />
            <Text style={styles.kicker}>GLOBAL STARS</Text>
            <Text style={styles.title}>PACK</Text>
            <View style={styles.emblem}>
              <Text style={styles.emblemText}>USA</Text>
            </View>
            <Text style={styles.footer}>5 STICKERS</Text>
            <View style={styles.crimpBottom} />
          </LinearGradient>

          <Animated.View style={[styles.tearGlow, tearGlowStyle]} />
          <Animated.View style={[styles.topFlap, flapStyle]}>
            <LinearGradient colors={['#fff0aa', '#d9972d', '#7c3e0d']} style={styles.flapGradient}>
              <View style={styles.crimpTop} />
              <View style={styles.tornEdge}>
                {Array.from({ length: 10 }, (_, index) => (
                  <View key={index} style={[styles.tooth, index % 2 === 0 && styles.toothDown]} />
                ))}
              </View>
            </LinearGradient>
          </Animated.View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: 260,
    height: 360,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'flex-end'
  },
  pressable: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 22
  },
  glow: {
    position: 'absolute',
    bottom: 34,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(255, 211, 106, 0.20)',
    shadowColor: gameColors.gold,
    shadowOpacity: 0.9,
    shadowRadius: 34,
    elevation: 12
  },
  packShell: {
    width: 188,
    height: 260,
    alignItems: 'center',
    justifyContent: 'flex-end'
  },
  packBody: {
    width: 188,
    height: 224,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    borderWidth: 2,
    borderTopWidth: 0,
    borderColor: '#fff0b8',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 28,
    paddingBottom: 18,
    overflow: 'hidden'
  },
  topFlap: {
    position: 'absolute',
    top: 0,
    width: 188,
    height: 58,
    zIndex: 8
  },
  flapGradient: {
    flex: 1,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderWidth: 2,
    borderBottomWidth: 0,
    borderColor: '#fff0b8',
    overflow: 'hidden'
  },
  tearGlow: {
    position: 'absolute',
    top: 54,
    width: 178,
    height: 7,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 248, 210, 0.90)',
    shadowColor: gameColors.gold,
    shadowOpacity: 1,
    shadowRadius: 20,
    zIndex: 7
  },
  slash: {
    position: 'absolute',
    bottom: 220,
    width: 220,
    height: 8,
    borderRadius: 8,
    backgroundColor: '#fffdf1',
    shadowColor: '#fff3a8',
    shadowOpacity: 1,
    shadowRadius: 22,
    zIndex: 20
  },
  impactFlash: {
    position: 'absolute',
    bottom: 196,
    width: 218,
    height: 98,
    borderRadius: 70,
    backgroundColor: 'rgba(255, 244, 185, 0.62)',
    shadowColor: gameColors.gold,
    shadowOpacity: 1,
    shadowRadius: 26,
    zIndex: 16
  },
  slashSpark: {
    position: 'absolute',
    bottom: 232,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#fff6b8',
    shadowColor: '#ffd36a',
    shadowOpacity: 1,
    shadowRadius: 10,
    zIndex: 18
  },
  tornEdge: {
    position: 'absolute',
    bottom: -1,
    left: 0,
    right: 0,
    height: 14,
    flexDirection: 'row',
    justifyContent: 'space-around'
  },
  tooth: {
    width: 18,
    height: 18,
    backgroundColor: '#7c3e0d',
    transform: [{ rotate: '45deg' }],
    marginTop: 2
  },
  toothDown: {
    marginTop: 7,
    backgroundColor: '#d9972d'
  },
  jumpingSticker: {
    position: 'absolute',
    bottom: 86,
    width: 58,
    height: 82,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.72)',
    backgroundColor: '#151019',
    zIndex: 5
  },
  jumpingImage: {
    width: '100%',
    height: '100%'
  },
  crimpTop: {
    position: 'absolute',
    top: 8,
    alignSelf: 'center',
    width: '92%',
    height: 18,
    borderRadius: 9,
    backgroundColor: 'rgba(255,255,255,0.18)'
  },
  crimpBottom: {
    position: 'absolute',
    bottom: 8,
    width: '92%',
    height: 18,
    borderRadius: 9,
    backgroundColor: 'rgba(0,0,0,0.16)'
  },
  kicker: {
    marginTop: 10,
    color: '#2a1805',
    fontWeight: '900',
    fontSize: 13,
    letterSpacing: 0
  },
  title: {
    color: '#fff8d0',
    fontWeight: '900',
    fontSize: 42,
    textShadowColor: 'rgba(0,0,0,0.42)',
    textShadowRadius: 8,
    letterSpacing: 0
  },
  shine: {
    position: 'absolute',
    width: 52,
    height: 320,
    backgroundColor: 'rgba(255,255,255,0.18)',
    transform: [{ rotate: '19deg' }],
    left: 34,
    top: -64
  },
  emblem: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(20, 16, 29, 0.82)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.48)'
  },
  emblemText: {
    color: gameColors.gold,
    fontWeight: '900',
    fontSize: 18,
    letterSpacing: 0
  },
  footer: {
    marginBottom: 24,
    color: '#fff7d6',
    fontWeight: '900',
    fontSize: 14,
    letterSpacing: 0
  }
});
