import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { useEffect } from 'react';
import { albumProgress } from '@/data/albumMock';
import { gameColors } from '@/theme/rarityTheme';

export function AlbumHeroProgress() {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(180, withTiming(albumProgress.percent / 100, { duration: 850 }));
  }, [progress]);

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`
  }));

  return (
    <View style={styles.panel}>
      <LinearGradient colors={['rgba(2, 34, 27, 0.96)', 'rgba(4, 10, 18, 0.96)']} style={styles.cover}>
        <View style={styles.coverSpine} />
        <Text style={styles.coverKicker}>ULTIMATE</Text>
        <Text style={styles.coverTitle}>STICKER{"\n"}ARENA</Text>
        <View style={styles.coverOrb}>
          <Ionicons name="trophy" size={42} color={gameColors.gold} />
        </View>
        <Text style={styles.coverFooter}>GLOBAL STARS</Text>
      </LinearGradient>

      <View style={styles.progressBlock}>
        <Text style={styles.sectionLabel}>PROGRESSO GERAL</Text>
        <Text style={styles.percent}>{albumProgress.percent}%</Text>
        <View style={styles.track}>
          <Animated.View style={[styles.fill, progressStyle]} />
        </View>
        <Text style={styles.count}>
          {albumProgress.collected} / {albumProgress.total} FIGURINHAS
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.rewardBlock}>
        <Text style={styles.sectionLabel}>RECOMPENSA AO COMPLETAR</Text>
        <View style={styles.rewardContent}>
          <RewardPreviewCard compact />
          <View style={styles.rewardTextBlock}>
            <Text style={styles.rewardTitle}>{albumProgress.rewardName}</Text>
            <Text style={styles.rewardSubtitle}>{albumProgress.rewardSubtitle}</Text>
          </View>
        </View>
      </View>
    </View>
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
    minHeight: 162,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 117, 0.18)',
    backgroundColor: 'rgba(4, 18, 24, 0.82)',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 14,
    padding: 12,
    overflow: 'hidden'
  },
  cover: {
    width: 116,
    height: 132,
    borderRadius: 7,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 117, 0.42)',
    justifyContent: 'space-between',
    transform: [{ rotate: '-2deg' }]
  },
  coverSpine: {
    position: 'absolute',
    left: 4,
    top: 0,
    bottom: 0,
    width: 5,
    backgroundColor: 'rgba(255,255,255,0.18)'
  },
  coverKicker: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 12
  },
  coverTitle: {
    color: '#26f56e',
    fontWeight: '900',
    fontSize: 18,
    lineHeight: 18
  },
  coverOrb: {
    position: 'absolute',
    right: 9,
    top: 36,
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: 'rgba(255, 211, 106, 0.13)',
    alignItems: 'center',
    justifyContent: 'center'
  },
  coverFooter: {
    color: '#fff4cf',
    fontSize: 9,
    fontWeight: '900'
  },
  progressBlock: {
    flex: 1.1,
    minWidth: 116
  },
  sectionLabel: {
    color: '#d8bda6',
    fontWeight: '900',
    fontSize: 11
  },
  percent: {
    color: '#ffffff',
    fontSize: 46,
    fontWeight: '900',
    lineHeight: 54
  },
  track: {
    height: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.12)',
    overflow: 'hidden'
  },
  fill: {
    height: '100%',
    borderRadius: 8,
    backgroundColor: '#19dc50'
  },
  count: {
    marginTop: 10,
    color: '#efe6da',
    fontSize: 14,
    fontWeight: '700'
  },
  divider: {
    width: 1,
    height: 120,
    backgroundColor: 'rgba(0, 255, 117, 0.42)'
  },
  rewardBlock: {
    flex: 1,
    minWidth: 145,
    gap: 10
  },
  rewardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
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
