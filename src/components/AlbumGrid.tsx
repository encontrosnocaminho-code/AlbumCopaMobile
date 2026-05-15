import { StyleSheet, Text, View } from 'react-native';
import { mockCards } from '@/data/mockCards';
import { gameColors } from '@/theme/rarityTheme';
import { StickerCard } from './StickerCard';

const legendaryCard = mockCards.find((card) => card.rarity === 'legendary') ?? mockCards[3];

export function AlbumGrid() {
  return (
    <View style={styles.grid}>
      {Array.from({ length: 12 }, (_, index) => {
        const filled = index === 0;

        return (
          <View key={index} style={styles.slot}>
            {filled ? (
              <StickerCard card={legendaryCard} revealed compact />
            ) : (
              <View style={styles.emptySlot}>
                <Text style={styles.emptyNumber}>{String(index + 1).padStart(2, '0')}</Text>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'center'
  },
  slot: {
    width: '30%',
    minWidth: 96,
    maxWidth: 118,
    height: 160
  },
  emptySlot: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.045)'
  },
  emptyNumber: {
    color: gameColors.muted,
    fontSize: 18,
    fontWeight: '900'
  }
});
