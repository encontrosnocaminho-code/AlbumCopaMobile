import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useMemo, useState } from 'react';
import { Image, Pressable, SafeAreaView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming
} from 'react-native-reanimated';
import { GameButton } from '@/components/GameButton';
import { Pack } from '@/components/Pack';
import { ParticleField } from '@/components/ParticleField';
import { mockCards, StickerCardData } from '@/data/mockCards';
import { useHaptics } from '@/hooks/useHaptics';
import { gameColors, rarityTheme } from '@/theme/rarityTheme';
import { delay } from '@/utils/animation';

const cardBack = require('@/assets/card_back.png');

type OpeningState = 'idle' | 'shaking' | 'opening' | 'singleReveal' | 'completed';

type PackOpeningScreenProps = {
  onContinue: () => void;
  onAlbum: () => void;
};

function FeaturedSticker({
  card,
  index,
  total,
  onNext,
  onFlip,
  completed = false
}: {
  card: StickerCardData;
  index: number;
  total: number;
  onNext: () => void;
  onFlip: () => void;
  completed?: boolean;
}) {
  const { width, height } = useWindowDimensions();
  const enter = useSharedValue(0);
  const flip = useSharedValue(0);
  const [revealed, setRevealed] = useState(false);
  const theme = rarityTheme[card.rarity];
  const cardWidth = Math.min(width * 0.78, 330);
  const cardHeight = Math.min(cardWidth * 1.42, height * 0.56);

  useEffect(() => {
    enter.value = 0;
    flip.value = 0;
    setRevealed(false);
    enter.value = withSequence(
      withTiming(1.08, { duration: 340 }),
      withSpring(1, { damping: 12, stiffness: 130 })
    );
  }, [card.id, enter, flip]);

  const cardStyle = useAnimatedStyle(() => ({
    opacity: interpolate(enter.value, [0, 0.25, 1], [0, 1, 1]),
    transform: [
      { translateY: interpolate(enter.value, [0, 1], [90, 0]) },
      { scale: interpolate(enter.value, [0, 1], [0.52, 1]) },
      { rotateZ: `${interpolate(enter.value, [0, 1], [-8, 0])}deg` }
    ]
  }));

  const backStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 1000 }, { rotateY: `${interpolate(flip.value, [0, 1], [0, 180])}deg` }]
  }));

  const frontStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 1000 }, { rotateY: `${interpolate(flip.value, [0, 1], [180, 360])}deg` }]
  }));

  const handlePress = () => {
    if (completed) return;
    if (!revealed) {
      setRevealed(true);
      onFlip();
      flip.value = withTiming(1, { duration: 620 });
      return;
    }
    onNext();
  };

  return (
    <Pressable disabled={completed} onPress={handlePress} style={styles.featuredWrap}>
      <Animated.View style={[styles.featuredCardShadow, cardStyle, { shadowColor: theme.primary }]}>
        <View style={[styles.featuredCard, { width: cardWidth, height: cardHeight, borderColor: theme.primary }]}>
          <Animated.View style={[styles.cardFace, styles.cardBackFace, backStyle]}>
            <Image source={cardBack} resizeMode="cover" style={styles.featuredImage} />
          </Animated.View>

          <Animated.View style={[styles.cardFace, frontStyle]}>
            <Image source={card.image} resizeMode="cover" style={styles.featuredImage} />
            <LinearGradient
              colors={['rgba(255,255,255,0.24)', 'rgba(255,255,255,0)', 'rgba(0,0,0,0.34)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
            <View style={[styles.rarityPill, { borderColor: theme.primary, backgroundColor: theme.glow }]}>
              <Text style={[styles.rarityText, { color: theme.text }]}>{card.rarityLabel}</Text>
            </View>
          </Animated.View>
        </View>
      </Animated.View>

      <View style={styles.revealHint}>
        <Text style={styles.counterText}>
          {index + 1} / {total}
        </Text>
        <View style={styles.tapHint}>
          <Text style={styles.tapText}>{completed ? 'PACOTE COMPLETO' : revealed ? 'TOQUE PARA A PRÓXIMA' : 'TOQUE PARA REVELAR'}</Text>
          {!completed ? <Ionicons name={revealed ? 'chevron-forward' : 'sync'} size={18} color={gameColors.gold} /> : null}
        </View>
      </View>
    </Pressable>
  );
}

export function PackOpeningScreen({ onContinue, onAlbum }: PackOpeningScreenProps) {
  const haptics = useHaptics();
  const [state, setState] = useState<OpeningState>('idle');
  const [currentIndex, setCurrentIndex] = useState(0);
  const flash = useSharedValue(0);
  const packDrop = useSharedValue(0);

  const currentCard = mockCards[currentIndex];

  const statusText = useMemo(() => {
    if (state === 'idle') return 'Toque para abrir';
    if (state === 'shaking') return 'Corte rápido!';
    if (state === 'opening') return 'Preparando a revelação...';
    if (state === 'completed') return 'Pacote completo';
    return 'Figurinha revelada';
  }, [state]);

  useEffect(() => {
    if (state === 'opening' || state === 'singleReveal' || state === 'completed') {
      packDrop.value = withSpring(1, { damping: 16, stiffness: 120 });
    } else {
      packDrop.value = withSpring(0, { damping: 16, stiffness: 120 });
    }
  }, [packDrop, state]);

  const openPack = async () => {
    if (state !== 'idle') return;

    setCurrentIndex(0);
    setState('shaking');
    haptics.light();
    await delay(300);
    setState('opening');
    haptics.medium();
    flash.value = withSequence(withTiming(1, { duration: 70 }), withTiming(0, { duration: 430 }));
    await delay(900);
    setState('singleReveal');
  };

  const showNextCard = () => {
    if (state !== 'singleReveal') return;

    if (currentCard.rarity === 'legendary') {
      haptics.success();
    } else {
      haptics.medium();
    }

    if (currentIndex >= mockCards.length - 1) {
      setState('completed');
      return;
    }

    setCurrentIndex((value) => value + 1);
  };

  const packStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(packDrop.value, [0, 1], [0, 250]) },
      { scale: interpolate(packDrop.value, [0, 1], [1, 0.58]) }
    ],
    opacity: interpolate(packDrop.value, [0, 1], [1, 0.88])
  }));

  const flashStyle = useAnimatedStyle(() => ({
    opacity: flash.value
  }));

  return (
    <LinearGradient colors={[gameColors.backgroundTop, '#17101f', gameColors.backgroundBottom]} style={styles.screen}>
      <ParticleField intensity={state === 'idle' ? 'medium' : 'high'} burst={state === 'opening'} />
      <Animated.View pointerEvents="none" style={[styles.flash, flashStyle]} />
      <SafeAreaView style={styles.safe}>
        <Text style={styles.title}>Pacote Global Stars</Text>
        <Text style={styles.status}>{statusText}</Text>

        <View style={styles.stage}>
          <Animated.View style={[styles.packLayer, packStyle]}>
            <Pack state={state === 'idle' ? 'idle' : state === 'shaking' ? 'shaking' : 'opening'} onPress={state === 'idle' ? openPack : undefined} />
          </Animated.View>

          {(state === 'singleReveal' || state === 'completed') && currentCard ? (
            <FeaturedSticker
              key={currentCard.id}
              card={currentCard}
              index={currentIndex}
              total={mockCards.length}
              onFlip={() => {
                if (currentCard.rarity === 'legendary') {
                  haptics.success();
                } else {
                  haptics.medium();
                }
              }}
              onNext={showNextCard}
              completed={state === 'completed'}
            />
          ) : null}

          {state === 'completed' ? (
            <View style={styles.completedActions}>
              <GameButton label="VER NO ÁLBUM" onPress={onAlbum} variant="dark" style={styles.actionButton} />
              <GameButton label="CONTINUAR" onPress={onContinue} style={styles.actionButton} />
            </View>
          ) : null}
        </View>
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
    paddingTop: 20
  },
  title: {
    color: gameColors.text,
    fontSize: 27,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 0
  },
  status: {
    marginTop: 8,
    color: gameColors.gold,
    fontSize: 16,
    fontWeight: '900',
    textAlign: 'center'
  },
  stage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  packLayer: {
    position: 'absolute',
    top: '50%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    transform: [{ translateY: -180 }]
  },
  featuredWrap: {
    position: 'absolute',
    top: 28,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
    elevation: 20
  },
  featuredCardShadow: {
    shadowOpacity: 0.94,
    shadowRadius: 28,
    elevation: 16
  },
  featuredCard: {
    borderRadius: 22,
    borderWidth: 3,
    overflow: 'hidden',
    backgroundColor: '#08080f'
  },
  cardFace: {
    ...StyleSheet.absoluteFillObject,
    backfaceVisibility: 'hidden',
    overflow: 'hidden'
  },
  cardBackFace: {
    zIndex: 2
  },
  featuredImage: {
    width: '100%',
    height: '100%'
  },
  rarityPill: {
    position: 'absolute',
    top: 14,
    right: 14,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 5
  },
  rarityText: {
    fontWeight: '900',
    fontSize: 11,
    textTransform: 'uppercase'
  },
  revealHint: {
    marginTop: 14,
    alignItems: 'center',
    gap: 6
  },
  counterText: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 17
  },
  tapHint: {
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1,
    borderColor: 'rgba(255, 211, 106, 0.22)'
  },
  tapText: {
    color: gameColors.gold,
    fontWeight: '900',
    fontSize: 11
  },
  completedActions: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 16,
    gap: 10,
    zIndex: 5
  },
  actionButton: {
    width: '100%'
  },
  flash: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 239, 180, 0.86)',
    zIndex: 3
  }
});
