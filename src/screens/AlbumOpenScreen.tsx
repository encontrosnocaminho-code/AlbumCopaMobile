import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useMemo, useState } from 'react';
import { Image, Modal, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { AlbumBottomNav } from '@/components/album/AlbumBottomNav';
import { AlbumHeroProgress, RewardPreviewCard } from '@/components/album/AlbumHeroProgress';
import { AlbumStickerGrid } from '@/components/album/AlbumStickerGrid';
import { CollectionSidebar } from '@/components/album/CollectionSidebar';
import { GameButton } from '@/components/GameButton';
import { ParticleField } from '@/components/ParticleField';
import {
  albumCollections,
  albumProgress,
  albumSlots,
  AlbumSlot,
  BottomNavItem,
  wallet
} from '@/data/albumMock';
import { gameColors } from '@/theme/rarityTheme';

type AlbumOpenScreenProps = {
  onBack: () => void;
  onOpenPack: () => void;
  onRoadTo100: () => void;
  onInventory: () => void;
};

function AnimatedStickerPreview({ slot, onClose }: { slot: AlbumSlot; onClose: () => void }) {
  const spin = useSharedValue(0);
  const { width, height } = useWindowDimensions();
  const previewWidth = Math.min(width * 0.86, 360);
  const previewHeight = Math.min(previewWidth * 1.42, height * 0.72);

  useEffect(() => {
    spin.value = 0;
    spin.value = withSequence(
      withTiming(0.82, { duration: 620 }),
      withSpring(1, { damping: 11, stiffness: 130 })
    );
  }, [slot.id, spin]);

  const cardStyle = useAnimatedStyle(() => ({
    opacity: interpolate(spin.value, [0, 0.08, 1], [0, 1, 1]),
    transform: [
      { perspective: 1000 },
      { rotateY: `${interpolate(spin.value, [0, 1], [0, 1080])}deg` },
      { scale: interpolate(spin.value, [0, 0.82, 1], [0.18, 1.08, 1]) },
      { translateY: interpolate(spin.value, [0, 1], [80, 0]) }
    ]
  }));

  return (
    <Modal transparent visible animationType="fade">
      <View style={styles.previewOverlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <Animated.View style={[styles.previewCard, cardStyle, { width: previewWidth, height: previewHeight }]}>
          {slot.image ? <Image source={slot.image} resizeMode="cover" style={styles.previewImage} /> : null}
          <LinearGradient colors={['rgba(255,255,255,0.30)', 'rgba(255,255,255,0)', 'rgba(0,0,0,0.20)']} style={StyleSheet.absoluteFill} />
        </Animated.View>
        <Text style={styles.previewTitle}>{slot.name}</Text>
        <Text style={styles.previewHint}>3D SPIN · TOQUE FORA PARA FECHAR</Text>
        <Pressable onPress={onClose} style={styles.closePreview}>
          <Ionicons name="close" size={25} color="#ffffff" />
        </Pressable>
      </View>
    </Modal>
  );
}

export function AlbumOpenScreen({ onBack, onOpenPack, onRoadTo100, onInventory }: AlbumOpenScreenProps) {
  const [activeCollectionId, setActiveCollectionId] = useState(albumCollections[0].id);
  const [selectedSlot, setSelectedSlot] = useState<AlbumSlot | null>(null);
  const [previewSlot, setPreviewSlot] = useState<AlbumSlot | null>(null);

  const activeCollection = useMemo(
    () => albumCollections.find((collection) => collection.id === activeCollectionId) ?? albumCollections[0],
    [activeCollectionId]
  );

  const handleSlotPress = (slot: AlbumSlot) => {
    setSelectedSlot(slot);
    if (slot.status === 'owned') {
      setPreviewSlot(slot);
    }
  };

  const handleBottomNav = (id: BottomNavItem['id']) => {
    if (id === 'packs') {
      onOpenPack();
    }
    if (id === 'challenges') {
      onRoadTo100();
    }
    if (id === 'inventory') {
      onInventory();
    }
  };

  return (
    <LinearGradient colors={['#02070d', '#061826', '#03050a']} style={styles.screen}>
      <ParticleField intensity="low" />
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Pressable onPress={onBack} style={styles.backButton}>
            <Ionicons name="chevron-back" size={30} color="#ffffff" />
          </Pressable>

          <View style={styles.headerCopy}>
            <Text style={styles.title}>ÁLBUM</Text>
            <Text style={styles.subtitle}>Complete seu álbum e ganhe recompensas incríveis!</Text>
          </View>

          <View style={styles.wallet}>
            <View style={styles.coin}>
              <Ionicons name="logo-bitcoin" size={18} color={gameColors.gold} />
            </View>
            <Text style={styles.walletText}>{wallet.coins.toLocaleString('pt-BR')}</Text>
            <View style={styles.walletDivider} />
            <Ionicons name="add" size={27} color="#19dc50" />
          </View>
        </View>

        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <AlbumHeroProgress />

          <Pressable onPress={onRoadTo100} style={styles.roadCard}>
            <LinearGradient colors={['rgba(25, 220, 80, 0.18)', 'rgba(3, 18, 24, 0.96)']} style={styles.roadCardGradient}>
              <View style={styles.roadIcon}>
                <Ionicons name="analytics" size={24} color="#19dc50" />
              </View>
              <View style={styles.roadCopy}>
                <Text style={styles.roadTitle}>ROAD TO 100%</Text>
                <Text style={styles.roadText}>Veja categorias, continentes e recompensas da reta final.</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#19dc50" />
            </LinearGradient>
          </Pressable>

          <View style={styles.tabs}>
            <View style={[styles.tab, styles.activeTab]}>
              <Text style={[styles.tabText, styles.activeTabText]}>ÁLBUM</Text>
            </View>
            <View style={styles.tab}>
              <Text style={styles.tabText}>MINHAS FIGURINHAS</Text>
              <View style={styles.tabBadge}>
                <Text style={styles.tabBadgeText}>12</Text>
              </View>
            </View>
            <View style={styles.tab}>
              <Text style={styles.tabText}>LISTA DE TROCAS</Text>
            </View>
          </View>

          <View style={styles.mainArea}>
            <CollectionSidebar
              collections={albumCollections}
              activeId={activeCollectionId}
              onSelect={(collection) => {
                if (!collection.locked) {
                  setActiveCollectionId(collection.id);
                }
              }}
            />
            <AlbumStickerGrid
              collection={activeCollection}
              slots={albumSlots}
              selectedSlotId={selectedSlot?.id}
              onSelectSlot={handleSlotPress}
            />
          </View>

          <View style={styles.footerCards}>
            <LinearGradient colors={['rgba(3, 30, 28, 0.92)', 'rgba(4, 10, 16, 0.96)']} style={styles.goldPack}>
              <View style={styles.packPlaceholder}>
                <Ionicons name="cube" size={36} color={gameColors.gold} />
              </View>
              <View style={styles.packCopy}>
                <Text style={styles.footerTitle}>PACOTE DE FIGURINHAS OURO</Text>
                <Text style={styles.footerText}>Abra pacotes para encontrar figurinhas que você ainda não tem!</Text>
              </View>
              <GameButton label="ABRIR PACOTES" onPress={onOpenPack} style={styles.packButton} />
              <View style={styles.packBadge}>
                <Text style={styles.packBadgeText}>3</Text>
              </View>
            </LinearGradient>

            <LinearGradient colors={['rgba(13, 18, 28, 0.96)', 'rgba(3, 10, 16, 0.96)']} style={styles.duplicates}>
              <RewardPreviewCard compact />
              <View style={styles.duplicateCopy}>
                <Text style={styles.footerText}>FIGURINHAS REPETIDAS</Text>
                <Text style={styles.duplicateCount}>{albumProgress.duplicates}</Text>
              </View>
              <Pressable style={styles.seeButton} onPress={onInventory}>
                <Text style={styles.seeButtonText}>VER</Text>
              </Pressable>
            </LinearGradient>
          </View>
        </ScrollView>

        <AlbumBottomNav activeId="album" onPress={handleBottomNav} />
      </SafeAreaView>

      {previewSlot ? <AnimatedStickerPreview slot={previewSlot} onClose={() => setPreviewSlot(null)} /> : null}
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
    fontSize: 29,
    letterSpacing: 0
  },
  subtitle: {
    marginTop: 4,
    color: '#efd9c7',
    fontWeight: '700',
    fontSize: 13,
    textAlign: 'center'
  },
  wallet: {
    minWidth: 104,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    backgroundColor: 'rgba(0,0,0,0.28)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    gap: 6
  },
  coin: {
    width: 25,
    height: 25,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 211, 106, 0.14)'
  },
  walletText: {
    color: '#fffaf0',
    fontWeight: '900',
    fontSize: 15
  },
  walletDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255,255,255,0.14)'
  },
  scroll: {
    flex: 1
  },
  scrollContent: {
    paddingHorizontal: 10,
    paddingBottom: 26,
    gap: 12
  },
  tabs: {
    minHeight: 58,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.10)',
    backgroundColor: 'rgba(3, 15, 23, 0.72)',
    flexDirection: 'row'
  },
  roadCard: {
    borderRadius: 14
  },
  roadCardGradient: {
    minHeight: 76,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(25, 220, 80, 0.22)',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  roadIcon: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: 'rgba(25, 220, 80, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(25, 220, 80, 0.36)',
    alignItems: 'center',
    justifyContent: 'center'
  },
  roadCopy: {
    flex: 1
  },
  roadTitle: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 15
  },
  roadText: {
    color: '#d8d1cf',
    fontWeight: '700',
    fontSize: 12,
    marginTop: 3
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent'
  },
  activeTab: {
    borderBottomColor: '#19dc50'
  },
  tabText: {
    color: '#d8bda6',
    fontWeight: '900',
    fontSize: 12
  },
  activeTabText: {
    color: '#19dc50'
  },
  tabBadge: {
    position: 'absolute',
    right: 14,
    top: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#d62922',
    alignItems: 'center',
    justifyContent: 'center'
  },
  tabBadgeText: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 11
  },
  mainArea: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 10
  },
  footerCards: {
    gap: 10
  },
  goldPack: {
    minHeight: 102,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    padding: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 10
  },
  packPlaceholder: {
    width: 66,
    height: 66,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 211, 106, 0.42)',
    backgroundColor: 'rgba(255, 211, 106, 0.12)',
    transform: [{ rotate: '-8deg' }]
  },
  packCopy: {
    flex: 1
  },
  footerTitle: {
    color: gameColors.text,
    fontWeight: '900',
    fontSize: 13
  },
  footerText: {
    color: '#d8d1cf',
    fontWeight: '700',
    fontSize: 12,
    marginTop: 4
  },
  packButton: {
    width: 132,
    marginLeft: 'auto'
  },
  packBadge: {
    position: 'absolute',
    right: 6,
    top: 5,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#d62922',
    alignItems: 'center',
    justifyContent: 'center'
  },
  packBadgeText: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 11
  },
  duplicates: {
    minHeight: 90,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  duplicateCopy: {
    flex: 1
  },
  duplicateCount: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 26
  },
  seeButton: {
    width: 86,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#19dc50',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(25, 220, 80, 0.10)'
  },
  seeButtonText: {
    color: '#19dc50',
    fontWeight: '900'
  },
  previewOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.86)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24
  },
  previewCard: {
    width: 250,
    height: 355,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: gameColors.gold,
    backgroundColor: '#08080f'
  },
  previewImage: {
    width: '100%',
    height: '100%'
  },
  previewTitle: {
    marginTop: 18,
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 22
  },
  previewHint: {
    marginTop: 6,
    color: gameColors.gold,
    fontWeight: '900',
    fontSize: 11
  },
  closePreview: {
    marginTop: 18,
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)'
  }
});
