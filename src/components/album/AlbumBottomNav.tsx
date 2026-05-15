import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BottomNavItem, bottomNavItems } from '@/data/albumMock';
import { gameColors } from '@/theme/rarityTheme';

type AlbumBottomNavProps = {
  activeId: BottomNavItem['id'];
  onPress: (id: BottomNavItem['id']) => void;
};

export function AlbumBottomNav({ activeId, onPress }: AlbumBottomNavProps) {
  return (
    <View style={styles.nav}>
      {bottomNavItems.map((item) => {
        const active = item.id === activeId;
        return (
          <Pressable key={item.id} onPress={() => onPress(item.id)} style={styles.item}>
            <View>
              <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={23} color={active ? '#19dc50' : '#a99aa0'} />
              {item.badge ? (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.badge}</Text>
                </View>
              ) : null}
            </View>
            <Text style={[styles.label, active && styles.activeLabel]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    minHeight: 88,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.10)',
    backgroundColor: 'rgba(3, 15, 24, 0.96)',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-start',
    paddingHorizontal: 8,
    paddingTop: 12,
    paddingBottom: 32
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4
  },
  label: {
    color: '#a99aa0',
    fontWeight: '800',
    fontSize: 10
  },
  activeLabel: {
    color: '#19dc50'
  },
  badge: {
    position: 'absolute',
    right: -10,
    top: -8,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#d62922',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
    borderWidth: 1,
    borderColor: gameColors.backgroundBottom
  },
  badgeText: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 11
  }
});
