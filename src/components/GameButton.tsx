import { LinearGradient } from 'expo-linear-gradient';
import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { gameColors } from '@/theme/rarityTheme';

type GameButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'gold' | 'dark';
  icon?: ReactNode;
  style?: ViewStyle;
};

export function GameButton({ label, onPress, variant = 'gold', icon, style }: GameButtonProps) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  const colors =
    variant === 'gold'
      ? (['#ffe28a', '#f5b93e', '#9e5c12'] as const)
      : (['rgba(255,255,255,0.16)', 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0.04)'] as const);

  return (
    <Animated.View style={[animatedStyle, style]}>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        onPressIn={() => {
          scale.value = withSpring(0.96, { damping: 16, stiffness: 260 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 12, stiffness: 220 });
        }}
        style={styles.pressable}
      >
        <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.button}>
          {icon}
          <Text style={[styles.label, variant === 'dark' && styles.darkLabel]}>{label}</Text>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  pressable: {
    borderRadius: 18
  },
  button: {
    minHeight: 58,
    borderRadius: 18,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 250, 225, 0.42)',
    shadowColor: gameColors.gold,
    shadowOpacity: 0.55,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8
  },
  label: {
    color: '#1b1004',
    fontWeight: '900',
    fontSize: 17,
    letterSpacing: 0,
    textAlign: 'center'
  },
  darkLabel: {
    color: gameColors.text
  }
});
