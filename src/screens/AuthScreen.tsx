import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { ParticleField } from '@/components/ParticleField';
import { gameColors } from '@/theme/rarityTheme';
import { useAuth } from '@/hooks/useAuth';

type AuthMode = 'login' | 'signup';

function AuthSubmitButton({ label, loading, onPress }: { label: string; loading: boolean; onPress: () => void }) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        accessibilityRole="button"
        disabled={loading}
        onPress={onPress}
        onPressIn={() => {
          scale.value = withSpring(0.97, { damping: 16, stiffness: 260 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 12, stiffness: 220 });
        }}
      >
        <LinearGradient colors={['#ffe28a', '#f3bb3c', '#9f5d12']} style={styles.submitButton}>
          {loading ? <ActivityIndicator color="#1b1004" /> : <Text style={styles.submitText}>{label}</Text>}
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

export function AuthScreen() {
  const { signIn, signUp, configured } = useAuth();
  const [mode, setMode] = useState<AuthMode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'error' | 'info'>('error');
  const [loading, setLoading] = useState(false);

  const isSignup = mode === 'signup';

  const showMessage = (nextMessage: string, type: 'error' | 'info' = 'error') => {
    setMessage(nextMessage);
    setMessageType(type);
  };

  const handleSubmit = async () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (isSignup && trimmedName.length < 2) {
      showMessage('Informe seu nome de colecionador.');
      return;
    }

    if (!trimmedEmail || !password) {
      showMessage('Preencha email e senha para continuar.');
      return;
    }

    if (password.length < 6) {
      showMessage('Use uma senha com pelo menos 6 caracteres.');
      return;
    }

    setLoading(true);
    setMessage('');

    const result = isSignup ? await signUp(trimmedName, trimmedEmail, password) : await signIn(trimmedEmail, password);

    setLoading(false);

    if (result.error) {
      showMessage(result.error);
      return;
    }

    if (result.info) {
      showMessage(result.info, 'info');
    }
  };

  const toggleMode = () => {
    setMode(isSignup ? 'login' : 'signup');
    setMessage('');
  };

  return (
    <LinearGradient colors={['#02070d', '#071a28', '#06050d']} style={styles.screen}>
      <ParticleField intensity="low" />
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.keyboard}>
          <View style={styles.header}>
            <View style={styles.logoMark}>
              <Ionicons name="albums" size={34} color={gameColors.gold} />
            </View>
            <Text style={styles.appName}>ULTIMATE STICKER ARENA</Text>
            <Text style={styles.subtitle}>Entre para salvar sua colecao, moedas e progresso.</Text>
          </View>

          <LinearGradient colors={['rgba(255,255,255,0.12)', 'rgba(255,255,255,0.04)']} style={styles.card}>
            <View style={styles.modeSwitch}>
              <Pressable onPress={() => setMode('login')} style={[styles.modeButton, !isSignup && styles.modeActive]}>
                <Text style={[styles.modeText, !isSignup && styles.modeActiveText]}>ENTRAR</Text>
              </Pressable>
              <Pressable onPress={() => setMode('signup')} style={[styles.modeButton, isSignup && styles.modeActive]}>
                <Text style={[styles.modeText, isSignup && styles.modeActiveText]}>CADASTRO</Text>
              </Pressable>
            </View>

            {isSignup ? (
              <View style={styles.inputGroup}>
                <Text style={styles.label}>NOME</Text>
                <View style={styles.inputShell}>
                  <Ionicons name="person" size={20} color={gameColors.gold} />
                  <TextInput
                    autoCapitalize="words"
                    autoCorrect={false}
                    editable={!loading}
                    onChangeText={setName}
                    placeholder="Seu nome"
                    placeholderTextColor="rgba(255,255,255,0.36)"
                    style={styles.input}
                    value={name}
                  />
                </View>
              </View>
            ) : null}

            <View style={styles.inputGroup}>
              <Text style={styles.label}>EMAIL</Text>
              <View style={styles.inputShell}>
                <Ionicons name="mail" size={20} color={gameColors.gold} />
                <TextInput
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={!loading}
                  keyboardType="email-address"
                  onChangeText={setEmail}
                  placeholder="voce@email.com"
                  placeholderTextColor="rgba(255,255,255,0.36)"
                  style={styles.input}
                  textContentType="emailAddress"
                  value={email}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>SENHA</Text>
              <View style={styles.inputShell}>
                <Ionicons name="lock-closed" size={20} color={gameColors.gold} />
                <TextInput
                  editable={!loading}
                  onChangeText={setPassword}
                  placeholder="Minimo 6 caracteres"
                  placeholderTextColor="rgba(255,255,255,0.36)"
                  secureTextEntry
                  style={styles.input}
                  textContentType={isSignup ? 'newPassword' : 'password'}
                  value={password}
                />
              </View>
            </View>

            {!configured ? (
              <View style={styles.configWarning}>
                <Ionicons name="warning" size={18} color="#ffdc7a" />
                <Text style={styles.configWarningText}>
                  Configure o arquivo .env com as chaves do Supabase antes de entrar.
                </Text>
              </View>
            ) : null}

            {message ? (
              <Text style={[styles.message, messageType === 'info' && styles.infoMessage]}>{message}</Text>
            ) : null}

            <AuthSubmitButton label={isSignup ? 'CRIAR CONTA' : 'ENTRAR NO ALBUM'} loading={loading} onPress={handleSubmit} />

            <Pressable disabled={loading} onPress={toggleMode} style={styles.secondaryAction}>
              <Text style={styles.secondaryText}>
                {isSignup ? 'Ja tenho uma conta' : 'Ainda nao tenho conta'}
              </Text>
            </Pressable>
          </LinearGradient>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1
  },
  safe: {
    flex: 1
  },
  keyboard: {
    flex: 1,
    justifyContent: 'center',
    padding: 20
  },
  header: {
    alignItems: 'center',
    marginBottom: 22
  },
  logoMark: {
    width: 78,
    height: 78,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 211, 106, 0.46)',
    backgroundColor: 'rgba(255, 211, 106, 0.10)',
    shadowColor: gameColors.gold,
    shadowOpacity: 0.52,
    shadowRadius: 24,
    elevation: 10
  },
  appName: {
    marginTop: 18,
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '900',
    textAlign: 'center'
  },
  subtitle: {
    marginTop: 8,
    color: '#d9cfc1',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center'
  },
  card: {
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(255, 211, 106, 0.22)',
    padding: 18,
    gap: 14,
    shadowColor: '#000000',
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 8
  },
  modeSwitch: {
    height: 48,
    borderRadius: 16,
    padding: 4,
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.26)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)'
  },
  modeButton: {
    flex: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },
  modeActive: {
    backgroundColor: 'rgba(255, 211, 106, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255, 211, 106, 0.42)'
  },
  modeText: {
    color: '#a99f9a',
    fontWeight: '900',
    fontSize: 13
  },
  modeActiveText: {
    color: gameColors.gold
  },
  inputGroup: {
    gap: 7
  },
  label: {
    color: '#d6c5b4',
    fontSize: 12,
    fontWeight: '900'
  },
  inputShell: {
    minHeight: 54,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    backgroundColor: 'rgba(0,0,0,0.28)',
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  input: {
    flex: 1,
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
    paddingVertical: 0
  },
  configWarning: {
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 198, 82, 0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255, 198, 82, 0.22)'
  },
  configWarningText: {
    flex: 1,
    color: '#ffe5a3',
    fontSize: 12,
    fontWeight: '700'
  },
  message: {
    color: '#ff9d9d',
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center'
  },
  infoMessage: {
    color: '#95f5b0'
  },
  submitButton: {
    minHeight: 58,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.42)',
    shadowColor: gameColors.gold,
    shadowOpacity: 0.42,
    shadowRadius: 18,
    elevation: 7
  },
  submitText: {
    color: '#1b1004',
    fontWeight: '900',
    fontSize: 16
  },
  secondaryAction: {
    alignSelf: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10
  },
  secondaryText: {
    color: '#d8bda6',
    fontWeight: '900',
    fontSize: 13
  }
});
