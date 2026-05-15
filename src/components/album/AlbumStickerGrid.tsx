import { Ionicons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { AlbumCollection, AlbumSlot } from '@/data/albumMock';
import { gameColors } from '@/theme/rarityTheme';
import { GameButton } from '../GameButton';
import { AlbumSlotCard } from './AlbumSlotCard';

type AlbumStickerGridProps = {
  collection: AlbumCollection;
  slots: AlbumSlot[];
  selectedSlotId?: string;
  onSelectSlot: (slot: AlbumSlot) => void;
};

export function AlbumStickerGrid({ collection, slots, selectedSlotId, onSelectSlot }: AlbumStickerGridProps) {
  const { width } = useWindowDimensions();
  const columns = width >= 430 ? 4 : 3;
  const availableWidth = Math.max(218, width - 144);
  const gap = 9;
  const cardWidth = useMemo(() => Math.floor((availableWidth - gap * (columns - 1) - 22) / columns), [availableWidth, columns]);

  return (
    <View style={styles.panel}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <View style={styles.crest}>
            <Text style={styles.crestText}>{collection.icon}</Text>
          </View>
          <View style={styles.titleCopy}>
            <Text numberOfLines={1} adjustsFontSizeToFit style={styles.title}>
              {collection.rank}. {collection.name}
            </Text>
            <Text style={styles.progress}>
              {collection.collected} / {collection.total}
            </Text>
          </View>
        </View>
        <GameButton
          label="VER RECOMPENSA"
          variant="dark"
          onPress={() => undefined}
          icon={<Ionicons name="gift-outline" size={18} color="#19dc50" />}
          style={styles.rewardButton}
        />
      </View>

      <View style={[styles.grid, { gap }]}>
        {slots.map((slot) => (
          <AlbumSlotCard
            key={slot.id}
            slot={slot}
            width={cardWidth}
            selected={slot.id === selectedSlotId}
            onPress={onSelectSlot}
          />
        ))}
      </View>

      <View style={styles.pagination}>
        <Ionicons name="chevron-back" size={24} color="rgba(255,255,255,0.42)" />
        <Text style={styles.pageText}>1 / 32</Text>
        <Ionicons name="chevron-forward" size={24} color="#efe6da" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    flex: 1,
    minHeight: 560,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 211, 106, 0.14)',
    backgroundColor: 'rgba(4, 16, 22, 0.84)',
    padding: 10,
    overflow: 'hidden'
  },
  header: {
    gap: 10,
    marginBottom: 10
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  crest: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(25, 220, 80, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(25, 220, 80, 0.42)'
  },
  crestText: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 13
  },
  titleCopy: {
    flex: 1
  },
  title: {
    color: gameColors.text,
    fontWeight: '900',
    fontSize: 19,
    textTransform: 'uppercase'
  },
  progress: {
    color: '#efe6da',
    fontWeight: '800',
    fontSize: 15
  },
  rewardButton: {
    alignSelf: 'stretch'
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center'
  },
  pagination: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 22
  },
  pageText: {
    color: gameColors.text,
    fontSize: 18,
    fontWeight: '900'
  }
});
