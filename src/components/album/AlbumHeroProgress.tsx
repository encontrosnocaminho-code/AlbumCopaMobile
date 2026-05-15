import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { useEffect } from 'react';
import { albumProgress } from '@/data/albumMock';
import { gameColors } from '@/theme/rarityTheme';

const headerMain = require('@/assets/header_main.png');

export function AlbumHeroProgress() {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(180, withTiming(albumProgress.percent / 100, { duration: 850 }));
  }, [progress]);

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`
  }));

  return (
    <ImageBackground source={headerMain} resizeMode="cover" imageStyle={styles.headerImage} style={styles.panel}>
      <View style={styles.progressOverlay}>
        <Text style={styles.percent}>{albumProgress.percent}%</Text>
        <View style={styles.track}>
          <Animated.View style={[styles.fill, progressStyle]} />
        </View>
        <Text style={styles.count}>
          {albumProgress.collected} / {albumProgress.total} FIGURINHAS
        </Text>
      </View>
    </ImageBackground>
  );
}

export function RewardPreviewCard({ compact = false }: { compact?: boolean }) {
  return (
    <LinearGradient colors={['#201607', '#111018', '#4a2c08']} style={[styles.rewardCard, compact && styles.compactRewardCard]}>
      <View style={styles.rewardGlow} />
      <Ionicons name="trophy" size={compact ? 34 : 48} color={gameColors.gold} />
      {!compact ? <Text style={styles.rewardCardText}>EXCLUSIVO</Text> : null}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  panel: {
    minHeight: 154,
    aspectRatio: 1768 / 438,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 117, 0.22)',
    backgroundColor: 'rgba(4, 18, 24, 0.82)',
    overflow: 'hidden'
  },
  headerImage: {
    borderRadius: 14
  },
  progressOverlay: {
    position: 'absolute',
    left: '33.5%',
    top: '25%',
    width: '32%',
    alignItems: 'flex-start'
  },
  percent: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '900',
    lineHeight: 38,
    textShadowColor: 'rgba(0,0,0,0.75)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8
  },
  track: {
    width: '100%',
    height: 7,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.12)',
    overflow: 'hidden',
    marginTop: 18
  },
  fill: {
    height: '100%',
    borderRadius: 8,
    backgroundColor: '#19dc50'
  },
  count: {
    marginTop: 11,
    color: '#efe6da',
    fontSize: 13,
    fontWeight: '900',
    textAlign: 'center',
    alignSelf: 'center',
    textShadowColor: 'rgba(0,0,0,0.75)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6
  },
  rewardCard: {
    width: 92,
    height: 126,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 211, 106, 0.65)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  },
  compactRewardCard: {
    width: 58,
    height: 78
  },
  rewardGlow: {
    position: 'absolute',
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: 'rgba(255, 211, 106, 0.16)'
  },
  rewardCardText: {
    marginTop: 10,
    color: gameColors.gold,
    fontWeight: '900',
    fontSize: 10
  },
  rewardTextBlock: {
    flex: 1
  },
  rewardTitle: {
    color: '#fffdf0',
    fontWeight: '900',
    fontSize: 11,
    textTransform: 'uppercase'
  },
  rewardSubtitle: {
    color: '#d8bda6',
    fontWeight: '700',
    fontSize: 10,
    marginTop: 3
  }
});
