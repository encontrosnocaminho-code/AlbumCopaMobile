import { Canvas, Circle, Group, RadialGradient, Rect, vec } from '@shopify/react-native-skia';
import { memo, useMemo } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

type ParticleFieldProps = {
  intensity?: 'low' | 'medium' | 'high' | 'legendary';
  burst?: boolean;
};

const particleCount = {
  low: 26,
  medium: 46,
  high: 72,
  legendary: 120
};

const palette = ['#ffd36a', '#fff2b2', '#7db8ff', '#b66cff', '#ffffff'];

export const ParticleField = memo(function ParticleField({
  intensity = 'medium',
  burst = false
}: ParticleFieldProps) {
  const { width, height } = useWindowDimensions();

  const particles = useMemo(() => {
    const count = particleCount[intensity];
    return Array.from({ length: count }, (_, index) => {
      const angle = (index / count) * Math.PI * 2;
      const radius = burst ? 32 + ((index * 31) % 220) : 0;
      const baseX = burst ? width / 2 + Math.cos(angle) * radius : ((index * 73) % Math.max(width, 1));
      const baseY = burst ? height * 0.44 + Math.sin(angle) * radius : ((index * 127) % Math.max(height, 1));

      return {
        x: baseX,
        y: baseY,
        r: 1.4 + ((index * 7) % 28) / 10,
        color: palette[index % palette.length],
        opacity: 0.18 + ((index * 11) % 48) / 100
      };
    });
  }, [burst, height, intensity, width]);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Rect x={0} y={0} width={width} height={height} opacity={0.64}>
          <RadialGradient
            c={vec(width / 2, height * 0.36)}
            r={Math.max(width, height) * 0.55}
            colors={['rgba(255, 211, 106, 0.24)', 'rgba(42, 20, 90, 0.10)', 'rgba(3, 4, 12, 0)']}
          />
        </Rect>
        <Group>
          {particles.map((particle, index) => (
            <Circle
              key={`${particle.x}-${particle.y}-${index}`}
              cx={particle.x}
              cy={particle.y}
              r={particle.r}
              color={particle.color}
              opacity={particle.opacity}
            />
          ))}
        </Group>
      </Canvas>
    </View>
  );
});
