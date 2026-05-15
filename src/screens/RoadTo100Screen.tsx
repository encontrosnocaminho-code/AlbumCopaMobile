import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { AlbumBottomNav } from '@/components/album/AlbumBottomNav';
import { GameButton } from '@/components/GameButton';
import { ParticleField } from '@/components/ParticleField';
import {
  continentProgress,
  roadCategories,
  RoadCategory,
  roadMilestones,
  roadSummary
} from '@/data/roadTo100Mock';
import { BottomNavItem } from '@/data/albumMock';
import { gameColors } from '@/theme/rarityTheme';

type RoadTo100ScreenProps = {
  onBack: () => void;
  onAlbum: () => void;
  onOpenPack: () => void;
  onInventory?: () => void;
};

function ProgressLine({ value, color }: { value: number; color: string }) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(120, withTiming(value, { duration: 850 }));
  }, [progress, value]);

  const style = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`
  }));

  return (
    <View style={styles.track}>
      <Animated.View style={[styles.fill, style, { backgroundColor: color }]} />
    </View>
  );
}

function CategoryCard({ category }: { category: RoadCategory }) {
  const percent = Math.round((category.collected / category.total) * 100);

  return (
    <LinearGradient colors={['rgba(255,255,255,0.08)', 'rgba(3, 12, 18, 0.92)']} style={styles.categoryCard}>
      <View style={[styles.categoryIcon, { borderColor: category.color, backgroundColor: `${category.color}22` }]}>
        <Ionicons name={category.icon as keyof typeof Ionicons.glyphMap} size={24} color={category.color} />
      </View>
      <View style={styles.categoryCopy}>
        <Text style={styles.categoryTitle}>{category.title}</Text>
        <Text style={styles.categorySubtitle}>{category.subtitle}</Text>
        <ProgressLine value={category.collected / category.total} color={category.color} />
      </View>
      <View style={styles.categoryMetric}>
        <Text style={[styles.categoryPercent, { color: category.color }]}>{percent}%</Text>
        <Text style={styles.categoryCount}>
          {category.collected}/{category.total}
        </Text>
      </View>
    </LinearGradient>
  );
}

export function RoadTo100Screen({ onBack, onAlbum, onOpenPack, onInventory }: RoadTo100ScreenProps) {
  const heroProgress = useSharedValue(0);

  useEffect(() => {
    heroProgress.value = withTiming(roadSummary.percent / 100, { duration: 900 });
  }, [heroProgress]);

  const heroFill = useAnimatedStyle(() => ({
    width: `${heroProgress.value * 100}%`
  }));

  const handleBottomNav = (id: BottomNavItem['id']) => {
    if (id === 'album') onAlbum();
    if (id === 'packs') onOpenPack();
    if (id === 'inventory') onInventory?.();
  };

  return (
    <LinearGradient colors={['#02070d', '#071926', '#03050a']} style={styles.screen}>
      <ParticleField intensity="medium" />
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Pressable onPress={onBack} style={styles.backButton}>
            <Ionicons name="chevron-back" size={30} color="#ffffff" />
          </Pressable>
          <View style={styles.headerCopy}>
            <Text style={styles.title}>ROAD TO 100%</Text>
            <Text style={styles.subtitle}>Sua rota para completar o álbum inteiro.</Text>
          </View>
          <View style={styles.levelBadge}>
            <Text style={styles.levelLabel}>NÍVEL</Text>
            <Text style={styles.levelValue}>{roadSummary.collectorLevel}</Text>
          </View>
        </View>

        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <LinearGradient colors={['rgba(0, 78, 51, 0.58)', 'rgba(5, 13, 20, 0.94)']} style={styles.hero}>
            <View style={styles.heroRing}>
              <Text style={styles.heroPercent}>{roadSummary.percent}%</Text>
              <Text style={styles.heroRingLabel}>COMPLETO</Text>
            </View>
            <View style={styles.heroCopy}>
              <Text style={styles.heroTitle}>Reta final em andamento</Text>
              <Text style={styles.heroText}>
                {roadSummary.collected} de {roadSummary.total} figurinhas coletadas
              </Text>
              <View style={styles.heroTrack}>
                <Animated.View style={[styles.heroFill, heroFill]} />
              </View>
              <View style={styles.heroStats}>
                <View style={styles.statPill}>
                  <Ionicons name="gift" size={16} color={gameColors.gold} />
                  <Text style={styles.statPillText}>Próxima recompensa em {roadSummary.nextRewardAt}%</Text>
                </View>
                <View style={styles.statPill}>
                  <Ionicons name="flame" size={16} color="#ff8a4c" />
                  <Text style={styles.statPillText}>{roadSummary.streak} dias seguidos</Text>
                </View>
              </View>
            </View>
          </LinearGradient>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categorias do álbum</Text>
            <Text style={styles.sectionHint}>Toque nas categorias depois para filtrar páginas.</Text>
          </View>

          <View style={styles.categories}>
            {roadCategories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </View>

          <View style={styles.twoColumns}>
            <LinearGradient colors={['rgba(3, 22, 28, 0.96)', 'rgba(4, 9, 15, 0.96)']} style={styles.panel}>
              <Text style={styles.panelTitle}>Progresso por continente</Text>
              {continentProgress.map((continent) => (
                <View key={continent.id} style={styles.continentRow}>
                  <View style={styles.continentCopy}>
                    <Text style={styles.continentLabel}>{continent.label}</Text>
                    <Text style={styles.continentCount}>
                      {continent.collected}/{continent.total}
                    </Text>
                  </View>
                  <ProgressLine value={continent.collected / continent.total} color={continent.color} />
                </View>
              ))}
            </LinearGradient>

            <LinearGradient colors={['rgba(24, 18, 8, 0.94)', 'rgba(4, 9, 15, 0.96)']} style={styles.panel}>
              <Text style={styles.panelTitle}>Marcos e recompensas</Text>
              {roadMilestones.map((milestone) => (
                <View key={milestone.id} style={[styles.milestone, milestone.unlocked && styles.unlockedMilestone]}>
                  <View style={[styles.milestoneDot, milestone.unlocked && styles.unlockedDot]}>
                    <Text style={styles.milestonePercent}>{milestone.percent}</Text>
                  </View>
                  <View style={styles.milestoneCopy}>
                    <Text style={styles.milestoneTitle}>{milestone.title}</Text>
                    <Text style={styles.milestoneReward}>{milestone.reward}</Text>
                  </View>
                  <Ionicons name={milestone.unlocked ? 'checkmark-circle' : 'lock-closed'} size={22} color={milestone.unlocked ? '#19dc50' : '#9b8b72'} />
                </View>
              ))}
            </LinearGradient>
          </View>

          <View style={styles.actions}>
            <GameButton label="VER ÁLBUM" onPress={onAlbum} variant="dark" style={styles.actionButton} />
            <GameButton label="ABRIR PACOTES" onPress={onOpenPack} style={styles.actionButton} />
          </View>
        </ScrollView>

        <AlbumBottomNav activeId="challenges" onPress={handleBottomNav} />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1
  },
  safe: {
    flex: 1
  },
  header: {
    minHeight: 92,
    paddingHorizontal: 14,
    paddingTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  backButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)'
  },
  headerCopy: {
    flex: 1,
    alignItems: 'center'
  },
  title: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 26,
    letterSpacing: 0,
    textAlign: 'center'
  },
  subtitle: {
    marginTop: 4,
    color: '#efd9c7',
    fontWeight: '700',
    fontSize: 12,
    textAlign: 'center'
  },
  levelBadge: {
    width: 62,
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 211, 106, 0.36)',
    backgroundColor: 'rgba(255, 211, 106, 0.09)'
  },
  levelLabel: {
    color: '#d8bda6',
    fontWeight: '900',
    fontSize: 9
  },
  levelValue: {
    color: gameColors.gold,
    fontWeight: '900',
    fontSize: 22
  },
  scroll: {
    flex: 1
  },
  content: {
    paddingHorizontal: 12,
    paddingBottom: 26,
    gap: 14
  },
  hero: {
    minHeight: 186,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(25, 220, 80, 0.28)',
    padding: 16,
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center'
  },
  heroRing: {
    width: 126,
    height: 126,
    borderRadius: 63,
    borderWidth: 8,
    borderColor: '#19dc50',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.24)'
  },
  heroPercent: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 34
  },
  heroRingLabel: {
    color: '#d8f8df',
    fontWeight: '900',
    fontSize: 10
  },
  heroCopy: {
    flex: 1
  },
  heroTitle: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 23
  },
  heroText: {
    color: '#d8d1cf',
    fontWeight: '700',
    marginTop: 5,
    fontSize: 13
  },
  heroTrack: {
    height: 9,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.14)',
    marginTop: 14,
    overflow: 'hidden'
  },
  heroFill: {
    height: '100%',
    borderRadius: 8,
    backgroundColor: '#19dc50'
  },
  heroStats: {
    gap: 8,
    marginTop: 12
  },
  statPill: {
    alignSelf: 'flex-start',
    minHeight: 30,
    borderRadius: 15,
    paddingHorizontal: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.08)'
  },
  statPillText: {
    color: '#fffaf0',
    fontWeight: '800',
    fontSize: 11
  },
  sectionHeader: {
    gap: 3
  },
  sectionTitle: {
    color: gameColors.text,
    fontWeight: '900',
    fontSize: 20
  },
  sectionHint: {
    color: gameColors.muted,
    fontWeight: '700',
    fontSize: 12
  },
  categories: {
    gap: 10
  },
  categoryCard: {
    minHeight: 94,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  categoryCopy: {
    flex: 1,
    gap: 5
  },
  categoryTitle: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 16
  },
  categorySubtitle: {
    color: '#c9bdc2',
    fontWeight: '700',
    fontSize: 11
  },
  categoryMetric: {
    alignItems: 'flex-end',
    minWidth: 58
  },
  categoryPercent: {
    fontWeight: '900',
    fontSize: 21
  },
  categoryCount: {
    color: '#d8d1cf',
    fontWeight: '800',
    fontSize: 11
  },
  track: {
    height: 7,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.12)',
    overflow: 'hidden'
  },
  fill: {
    height: '100%',
    borderRadius: 6
  },
  twoColumns: {
    gap: 12
  },
  panel: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    padding: 14,
    gap: 12
  },
  panelTitle: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 17
  },
  continentRow: {
    gap: 6
  },
  continentCopy: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  continentLabel: {
    color: '#f7efe6',
    fontWeight: '900',
    fontSize: 13
  },
  continentCount: {
    color: '#c9bdc2',
    fontWeight: '800',
    fontSize: 12
  },
  milestone: {
    minHeight: 58,
    borderRadius: 13,
    padding: 9,
    backgroundColor: 'rgba(255,255,255,0.06)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  unlockedMilestone: {
    borderWidth: 1,
    borderColor: 'rgba(25, 220, 80, 0.25)'
  },
  milestoneDot: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.10)'
  },
  unlockedDot: {
    backgroundColor: 'rgba(25, 220, 80, 0.16)'
  },
  milestonePercent: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 13
  },
  milestoneCopy: {
    flex: 1
  },
  milestoneTitle: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 13
  },
  milestoneReward: {
    color: '#d8bda6',
    fontWeight: '700',
    fontSize: 11,
    marginTop: 2
  },
  actions: {
    flexDirection: 'row',
    gap: 10
  },
  actionButton: {
    flex: 1
  }
});
