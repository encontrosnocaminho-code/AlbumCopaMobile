import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo, useState } from 'react';
import { Image, Modal, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AlbumBottomNav } from '@/components/album/AlbumBottomNav';
import { ParticleField } from '@/components/ParticleField';
import { BottomNavItem, wallet } from '@/data/albumMock';
import { InventorySticker, inventorySections, inventorySummary, vaultStats } from '@/data/inventoryMock';
import { gameColors, rarityTheme } from '@/theme/rarityTheme';

type InventoryVaultScreenProps = {
  onBack: () => void;
  onAlbum: () => void;
  onOpenPack: () => void;
  onRoadTo100: () => void;
};

function SummaryCard({ item }: { item: (typeof inventorySummary)[number] }) {
  return (
    <LinearGradient colors={[`${item.color}22`, 'rgba(5, 12, 20, 0.96)']} style={[styles.summaryCard, { borderColor: `${item.color}55` }]}>
      <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={35} color={item.color} />
      <Text style={[styles.summaryLabel, { color: item.color }]}>{item.label}</Text>
      <Text style={styles.summaryCount}>{item.count}</Text>
    </LinearGradient>
  );
}

function InventoryCard({ sticker, width, onPress }: { sticker: InventorySticker; width: number; onPress: () => void }) {
  const theme = rarityTheme[sticker.rarity];

  return (
    <Pressable onPress={onPress} style={[styles.stickerWrap, { width }]}>
      <View style={[styles.stickerCard, { borderColor: theme.primary, shadowColor: theme.primary }]}>
        <Image source={sticker.image} resizeMode="cover" style={styles.stickerImage} />
        <LinearGradient colors={['rgba(0,0,0,0.04)', 'rgba(0,0,0,0.18)', 'rgba(0,0,0,0.72)']} style={StyleSheet.absoluteFill} />
        <View style={styles.ratingBlock}>
          <Text style={styles.rating}>{sticker.rating}</Text>
          <Text style={styles.position}>{sticker.position}</Text>
        </View>
        {sticker.protected ? (
          <View style={styles.protectedBadge}>
            <Ionicons name="lock-closed" size={11} color={gameColors.gold} />
          </View>
        ) : null}
        <Text numberOfLines={1} adjustsFontSizeToFit style={styles.stickerName}>
          {sticker.name}
        </Text>
      </View>
      <Text style={styles.quantity}>{sticker.quantity > 1 ? `x${sticker.quantity}` : sticker.quantity}</Text>
    </Pressable>
  );
}

export function InventoryVaultScreen({ onBack, onAlbum, onOpenPack, onRoadTo100 }: InventoryVaultScreenProps) {
  const [preview, setPreview] = useState<InventorySticker | null>(null);
  const [denseGrid, setDenseGrid] = useState(true);
  const cardWidth = denseGrid ? 76 : 104;
  const storagePercent = useMemo(() => vaultStats.used / vaultStats.total, []);

  const handleBottomNav = (id: BottomNavItem['id']) => {
    if (id === 'album') onAlbum();
    if (id === 'packs') onOpenPack();
    if (id === 'challenges') onRoadTo100();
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
            <Text style={styles.title}>INVENTÁRIO / COFRE</Text>
            <Text style={styles.subtitle}>Gerencie suas figurinhas e organize sua coleção</Text>
          </View>
          <View style={styles.wallet}>
            <Ionicons name="logo-bitcoin" size={18} color={gameColors.gold} />
            <Text style={styles.walletText}>{wallet.coins.toLocaleString('pt-BR')}</Text>
            <View style={styles.walletDivider} />
            <Ionicons name="add" size={27} color="#19dc50" />
          </View>
        </View>

        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.summaryRow}>
            {inventorySummary.map((item) => (
              <SummaryCard key={item.id} item={item} />
            ))}
          </ScrollView>

          <View style={styles.controls}>
            <Pressable style={styles.filterButton}>
              <Ionicons name="options" size={22} color="#d8bda6" />
              <Text style={styles.controlText}>FILTROS</Text>
              <View style={styles.filterBadge}>
                <Text style={styles.filterBadgeText}>2</Text>
              </View>
            </Pressable>
            <View style={styles.searchBox}>
              <Ionicons name="search" size={22} color="#887f85" />
              <Text style={styles.searchText}>Buscar figurinha...</Text>
            </View>
            <View style={styles.sortBox}>
              <Text style={styles.sortLabel}>ORDENAR</Text>
              <Text style={styles.sortValue}>Mais novas</Text>
            </View>
            <Pressable onPress={() => setDenseGrid(true)} style={[styles.gridMode, denseGrid && styles.activeGridMode]}>
              <Ionicons name="grid" size={24} color={denseGrid ? '#19dc50' : '#a99aa0'} />
            </Pressable>
            <Pressable onPress={() => setDenseGrid(false)} style={[styles.gridMode, !denseGrid && styles.activeGridMode]}>
              <Ionicons name="apps" size={24} color={!denseGrid ? '#19dc50' : '#a99aa0'} />
            </Pressable>
          </View>

          {inventorySections.map((section) => (
            <LinearGradient key={section.id} colors={['rgba(3, 18, 24, 0.96)', 'rgba(3, 9, 15, 0.96)']} style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name={section.icon as keyof typeof Ionicons.glyphMap} size={24} color={section.color} />
                <Text style={[styles.sectionTitle, { color: section.color }]}>
                  {section.title} ({section.count})
                </Text>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.stickerRow}>
                {section.stickers.map((sticker) => (
                  <InventoryCard key={sticker.id} sticker={sticker} width={cardWidth} onPress={() => setPreview(sticker)} />
                ))}
              </ScrollView>
            </LinearGradient>
          ))}

          <LinearGradient colors={['rgba(2, 34, 45, 0.96)', 'rgba(4, 10, 16, 0.96)']} style={styles.vaultPanel}>
            <View style={styles.vaultArt}>
              <Ionicons name="file-tray-stacked" size={54} color={gameColors.gold} />
            </View>
            <View style={styles.vaultCopy}>
              <Text style={styles.vaultTitle}>{vaultStats.title}</Text>
              <Text style={styles.vaultText}>{vaultStats.subtitle}</Text>
            </View>
            <View style={styles.vaultMetric}>
              <Text style={styles.vaultMetricLabel}>ESPAÇOS UTILIZADOS</Text>
              <Text style={styles.vaultMetricValue}>
                {vaultStats.used} / {vaultStats.total}
              </Text>
              <View style={styles.vaultTrack}>
                <View style={[styles.vaultFill, { width: `${storagePercent * 100}%` }]} />
              </View>
            </View>
          </LinearGradient>

          <View style={styles.actions}>
            <ActionCard icon="logo-bitcoin" title="VENDA RÁPIDA" text="Ganhe moedas" />
            <ActionCard icon="shield-checkmark" title="PROTEGER" text="Proteger selecionadas" />
            <ActionCard icon="file-tray-stacked" title="ENVIAR AO COFRE" text="Mover para o cofre" />
          </View>
        </ScrollView>

        <AlbumBottomNav activeId="inventory" onPress={handleBottomNav} />
      </SafeAreaView>

      <Modal transparent visible={!!preview} animationType="fade">
        <View style={styles.previewOverlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setPreview(null)} />
          <View style={styles.previewCard}>
            {preview ? <Image source={preview.image} resizeMode="cover" style={styles.previewImage} /> : null}
          </View>
          <Text style={styles.previewTitle}>{preview?.name}</Text>
          <Text style={styles.previewSubtitle}>
            {preview?.collection} · {preview?.quantity ? `x${preview.quantity}` : ''}
          </Text>
          <Pressable onPress={() => setPreview(null)} style={styles.closePreview}>
            <Ionicons name="close" size={25} color="#ffffff" />
          </Pressable>
        </View>
      </Modal>
    </LinearGradient>
  );
}

function ActionCard({ icon, title, text }: { icon: keyof typeof Ionicons.glyphMap; title: string; text: string }) {
  return (
    <Pressable style={styles.actionCard}>
      <Ionicons name={icon} size={28} color={gameColors.gold} />
      <View style={styles.actionCopy}>
        <Text style={styles.actionTitle}>{title}</Text>
        <Text style={styles.actionText}>{text}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safe: { flex: 1 },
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
  headerCopy: { flex: 1, alignItems: 'center' },
  title: { color: '#ffffff', fontWeight: '900', fontSize: 25, textAlign: 'center', letterSpacing: 0 },
  subtitle: { marginTop: 4, color: '#efd9c7', fontWeight: '700', fontSize: 12, textAlign: 'center' },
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
  walletText: { color: '#fffaf0', fontWeight: '900', fontSize: 15 },
  walletDivider: { width: 1, height: 30, backgroundColor: 'rgba(255,255,255,0.14)' },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 12, paddingBottom: 26, gap: 14 },
  summaryRow: { gap: 10, paddingRight: 12 },
  summaryCard: {
    width: 138,
    height: 142,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9
  },
  summaryLabel: { fontWeight: '900', fontSize: 12, textTransform: 'uppercase' },
  summaryCount: { color: '#ffffff', fontWeight: '900', fontSize: 27 },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  filterButton: {
    height: 52,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    backgroundColor: 'rgba(255,255,255,0.06)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8
  },
  controlText: { color: '#efe6da', fontWeight: '900', fontSize: 12 },
  filterBadge: {
    position: 'absolute',
    right: -5,
    top: -7,
    width: 25,
    height: 25,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#19dc50'
  },
  filterBadgeText: { color: '#063710', fontWeight: '900', fontSize: 11 },
  searchBox: {
    flex: 1,
    height: 52,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    backgroundColor: 'rgba(255,255,255,0.055)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8
  },
  searchText: { color: '#a99aa0', fontWeight: '700', fontSize: 13 },
  sortBox: {
    width: 112,
    height: 52,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    backgroundColor: 'rgba(255,255,255,0.055)',
    justifyContent: 'center',
    paddingHorizontal: 10
  },
  sortLabel: { color: '#d8bda6', fontWeight: '900', fontSize: 10 },
  sortValue: { color: '#efe6da', fontWeight: '700', fontSize: 12 },
  gridMode: {
    width: 42,
    height: 52,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.045)'
  },
  activeGridMode: { borderColor: '#19dc50', backgroundColor: 'rgba(25, 220, 80, 0.12)' },
  section: { borderRadius: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.11)', padding: 12 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  sectionTitle: { fontWeight: '900', fontSize: 20, textTransform: 'uppercase' },
  stickerRow: { gap: 12, paddingRight: 12 },
  stickerWrap: { alignItems: 'center', gap: 5 },
  stickerCard: {
    width: '100%',
    aspectRatio: 0.7,
    borderRadius: 12,
    borderWidth: 2,
    overflow: 'hidden',
    backgroundColor: '#09070f',
    shadowOpacity: 0.74,
    shadowRadius: 10,
    elevation: 6
  },
  stickerImage: { width: '100%', height: '100%' },
  ratingBlock: { position: 'absolute', top: 7, left: 6 },
  rating: { color: '#ffffff', fontWeight: '900', fontSize: 18, textShadowColor: '#000', textShadowRadius: 4 },
  position: { color: '#ffffff', fontWeight: '900', fontSize: 10, textShadowColor: '#000', textShadowRadius: 4 },
  protectedBadge: {
    position: 'absolute',
    right: 6,
    top: 7,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.48)'
  },
  stickerName: {
    position: 'absolute',
    bottom: 7,
    left: 5,
    right: 5,
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 10,
    textAlign: 'center',
    textShadowColor: '#000',
    textShadowRadius: 4
  },
  quantity: { color: '#ffffff', fontWeight: '900', fontSize: 13 },
  vaultPanel: {
    minHeight: 128,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  vaultArt: {
    width: 92,
    height: 92,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 211, 106, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 211, 106, 0.28)'
  },
  vaultCopy: { flex: 1 },
  vaultTitle: { color: gameColors.gold, fontWeight: '900', fontSize: 16, textTransform: 'uppercase' },
  vaultText: { color: '#d8d1cf', fontWeight: '700', fontSize: 13, marginTop: 6 },
  vaultMetric: { width: 122, gap: 5 },
  vaultMetricLabel: { color: '#d8bda6', fontWeight: '900', fontSize: 10 },
  vaultMetricValue: { color: '#fff4cf', fontWeight: '900', fontSize: 19 },
  vaultTrack: { height: 8, borderRadius: 7, backgroundColor: 'rgba(255,255,255,0.14)', overflow: 'hidden' },
  vaultFill: { height: '100%', borderRadius: 7, backgroundColor: '#19dc50' },
  actions: { flexDirection: 'row', gap: 10 },
  actionCard: {
    flex: 1,
    minHeight: 78,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    backgroundColor: 'rgba(255,255,255,0.055)',
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  actionCopy: { flex: 1 },
  actionTitle: { color: '#ffffff', fontWeight: '900', fontSize: 12 },
  actionText: { color: '#d8d1cf', fontWeight: '700', fontSize: 11, marginTop: 3 },
  previewOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.86)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  previewCard: { width: 250, height: 355, borderRadius: 18, overflow: 'hidden', borderWidth: 2, borderColor: gameColors.gold, backgroundColor: '#08080f' },
  previewImage: { width: '100%', height: '100%' },
  previewTitle: { marginTop: 18, color: '#ffffff', fontWeight: '900', fontSize: 22 },
  previewSubtitle: { marginTop: 5, color: '#d8d1cf', fontWeight: '700' },
  closePreview: { marginTop: 18, width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.12)' }
});
