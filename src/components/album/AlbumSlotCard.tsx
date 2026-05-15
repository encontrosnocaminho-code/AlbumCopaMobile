import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { AlbumSlot } from '@/data/albumMock';
import { rarityTheme } from '@/theme/rarityTheme';

type AlbumSlotCardProps = {
  slot: AlbumSlot;
  width: number;
  selected?: boolean;
  onPress: (slot: AlbumSlot) => void;
};

export function AlbumSlotCard({ slot, width, selected = false, onPress }: AlbumSlotCardProps) {
  const owned = slot.status === 'owned' && slot.image;
  const rarity = slot.rarity ? rarityTheme[slot.rarity] : null;

  return (
    <Pressable onPress={() => onPress(slot)} style={[styles.wrap, { width, height: width * 1.42 }, selected && styles.selected]}>
      {owned ? (
        <View style={[styles.owned, { borderColor: rarity?.primary ?? '#ffd36a', shadowColor: rarity?.primary ?? '#ffd36a' }]}>
          <Image source={slot.image} resizeMode="cover" style={styles.image} />
          <LinearGradient colors={['rgba(255,255,255,0.30)', 'rgba(255,255,255,0)', 'rgba(0,0,0,0.42)']} style={StyleSheet.absoluteFill} />
          <Text numberOfLines={1} adjustsFontSizeToFit style={styles.cardName}>
            {slot.name}
          </Text>
        </View>
      ) : (
        <LinearGradient colors={['rgba(18, 28, 28, 0.92)', 'rgba(7, 9, 14, 0.96)']} style={styles.missing}>
          <View style={styles.placeholderPattern} />
          <Text style={styles.missingNumber}>{slot.number}</Text>
          <Text style={styles.missingText}>FALTANDO</Text>
          {selected ? <Ionicons name="scan" size={18} color="#19dc50" style={styles.scanIcon} /> : null}
        </LinearGradient>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: 10,
    marginBottom: 10
  },
  selected: {
    transform: [{ scale: 0.98 }]
  },
  owned: {
    flex: 1,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 2,
    backgroundColor: '#09070f',
    shadowOpacity: 0.85,
    shadowRadius: 10,
    elevation: 6
  },
  image: {
    width: '100%',
    height: '100%'
  },
  cardName: {
    position: 'absolute',
    bottom: 7,
    left: 5,
    right: 5,
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 10,
    textAlign: 'center',
    textShadowColor: '#000000',
    textShadowRadius: 4
  },
  missing: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  },
  placeholderPattern: {
    position: 'absolute',
    width: '140%',
    height: '140%',
    borderWidth: 1,
    borderColor: 'rgba(255, 211, 106, 0.08)',
    transform: [{ rotate: '-24deg' }]
  },
  missingNumber: {
    color: 'rgba(255,255,255,0.38)',
    fontWeight: '900',
    fontSize: 26
  },
  missingText: {
    marginTop: 3,
    color: 'rgba(255,255,255,0.52)',
    fontWeight: '900',
    fontSize: 9
  },
  scanIcon: {
    position: 'absolute',
    right: 7,
    top: 7
  }
});
