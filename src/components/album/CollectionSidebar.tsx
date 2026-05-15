import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AlbumCollection } from '@/data/albumMock';
import { gameColors } from '@/theme/rarityTheme';

type CollectionSidebarProps = {
  collections: AlbumCollection[];
  activeId: string;
  onSelect: (collection: AlbumCollection) => void;
};

export function CollectionSidebar({ collections, activeId, onSelect }: CollectionSidebarProps) {
  return (
    <View style={styles.sidebar}>
      {collections.map((collection) => {
        const active = collection.id === activeId;
        return (
          <Pressable
            key={collection.id}
            onPress={() => onSelect(collection)}
            style={[styles.item, active && styles.activeItem, collection.locked && styles.lockedItem]}
          >
            <Text style={[styles.rank, active && styles.activeText]}>{collection.rank}</Text>
            <View style={[styles.iconBadge, active && styles.activeIcon]}>
              <Text style={styles.iconText}>{collection.icon}</Text>
            </View>
            <View style={styles.copy}>
              <Text numberOfLines={1} adjustsFontSizeToFit style={[styles.name, active && styles.activeText, collection.locked && styles.lockedText]}>
                {collection.shortName}
              </Text>
              <Text style={[styles.progress, collection.locked && styles.lockedText]}>
                {collection.collected} / {collection.total}
              </Text>
            </View>
            {collection.locked ? (
              <View style={styles.unlock}>
                <Ionicons name="lock-closed" size={13} color="#8b8a91" />
                <Text style={styles.unlockText}>{collection.unlockCost}</Text>
              </View>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    width: 92,
    gap: 8
  },
  item: {
    minHeight: 82,
    borderRadius: 12,
    padding: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    backgroundColor: 'rgba(0, 20, 28, 0.72)',
    justifyContent: 'center'
  },
  activeItem: {
    backgroundColor: 'rgba(0, 116, 55, 0.42)',
    borderColor: '#18f263'
  },
  lockedItem: {
    opacity: 0.62
  },
  rank: {
    position: 'absolute',
    left: 8,
    top: 8,
    color: gameColors.text,
    fontWeight: '900',
    fontSize: 15
  },
  iconBadge: {
    alignSelf: 'flex-end',
    minWidth: 28,
    height: 20,
    borderRadius: 5,
    backgroundColor: 'rgba(255,255,255,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4
  },
  activeIcon: {
    backgroundColor: 'rgba(25, 220, 80, 0.18)'
  },
  iconText: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 11
  },
  copy: {
    marginTop: 8
  },
  name: {
    color: gameColors.text,
    fontWeight: '900',
    fontSize: 13,
    textTransform: 'uppercase'
  },
  progress: {
    color: '#efe6da',
    fontWeight: '700',
    fontSize: 13,
    marginTop: 2
  },
  activeText: {
    color: '#ffffff'
  },
  lockedText: {
    color: '#8f8b92'
  },
  unlock: {
    marginTop: 8,
    minHeight: 28,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 5
  },
  unlockText: {
    color: '#f4e4ff',
    fontWeight: '900',
    fontSize: 12
  }
});
