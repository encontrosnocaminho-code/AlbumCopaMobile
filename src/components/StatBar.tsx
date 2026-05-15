import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { gameColors } from '@/theme/rarityTheme';

type StatBarProps = {
  label: string;
  value: number;
  color: string;
  animate?: boolean;
};

export function StatBar({ label, value, color, animate = false }: StatBarProps) {
  const progress = useSharedValue(0);
  const [displayValue, setDisplayValue] = useState(animate ? 0 : value);

  useEffect(() => {
    progress.value = withTiming(value / 100, { duration: animate ? 1000 : 450 });

    if (!animate) {
      setDisplayValue(value);
      return;
    }

    let frame = 0;
    const totalFrames = 42;
    const timer = setInterval(() => {
      frame += 1;
      setDisplayValue(Math.min(value, Math.round((value * frame) / totalFrames)));
      if (frame >= totalFrames) {
        clearInterval(timer);
      }
    }, 24);

    return () => clearInterval(timer);
  }, [animate, progress, value]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`
  }));

  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, fillStyle, { backgroundColor: color }]} />
      </View>
      <Text style={styles.value}>{displayValue}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    width: '100%'
  },
  label: {
    width: 34,
    color: gameColors.muted,
    fontSize: 11,
    fontWeight: '800'
  },
  track: {
    flex: 1,
    height: 7,
    borderRadius: 5,
    backgroundColor: 'rgba(255,255,255,0.10)',
    overflow: 'hidden'
  },
  fill: {
    height: '100%',
    borderRadius: 5
  },
  value: {
    width: 28,
    color: gameColors.text,
    fontSize: 12,
    fontWeight: '900',
    textAlign: 'right'
  }
});
