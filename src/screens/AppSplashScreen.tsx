import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useEffect } from 'react';

const splashImage = require('@/assets/splash-screen.png');

type AppSplashScreenProps = {
  onFinish: () => void;
};

export function AppSplashScreen({ onFinish }: AppSplashScreenProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(1, { duration: 1900 });
    const timer = setTimeout(onFinish, 2150);
    return () => clearTimeout(timer);
  }, [onFinish, progress]);

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`
  }));

  return (
    <ImageBackground source={splashImage} resizeMode="cover" style={styles.screen}>
      <View style={styles.loadingWrap}>
        <View style={styles.track}>
          <Animated.View style={[styles.fill, progressStyle]} />
        </View>
        <Text style={styles.loadingText}>CARREGANDO...</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#020602',
    justifyContent: 'flex-end'
  },
  loadingWrap: {
    paddingHorizontal: 76,
    paddingBottom: 46,
    gap: 14
  },
  track: {
    height: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(130, 255, 108, 0.78)',
    backgroundColor: 'rgba(255,255,255,0.12)',
    overflow: 'hidden',
    shadowColor: '#43ff58',
    shadowOpacity: 0.75,
    shadowRadius: 10,
    elevation: 8
  },
  fill: {
    height: '100%',
    borderRadius: 12,
    backgroundColor: '#7cff5f'
  },
  loadingText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 6,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.88)',
    textShadowRadius: 8
  }
});
