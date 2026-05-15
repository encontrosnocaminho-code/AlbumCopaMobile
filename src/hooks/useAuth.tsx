import { Session, User } from '@supabase/supabase-js';
import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

type AuthResult = {
  error?: string;
  info?: string;
};

type AuthContextValue = {
  session: Session | null;
  user: User | null;
  initializing: boolean;
  configured: boolean;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (name: string, email: string, password: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

async function syncProfile(user: User, fallback?: { name?: string; email?: string }) {
  const name = fallback?.name ?? user.user_metadata?.name ?? user.email?.split('@')[0] ?? 'Colecionador';
  const email = fallback?.email ?? user.email ?? '';

  await supabase.from('profiles').upsert({
    id: user.id,
    name,
    email
  });
}

function getAuthMessage(message?: string) {
  if (!message) {
    return 'Nao foi possivel concluir agora. Tente novamente.';
  }

  const normalized = message.toLowerCase();

  if (normalized.includes('invalid login credentials')) {
    return 'Email ou senha incorretos.';
  }

  if (normalized.includes('email rate limit')) {
    return 'Muitas tentativas. Aguarde um pouco e tente novamente.';
  }

  if (normalized.includes('password')) {
    return 'A senha precisa atender aos requisitos minimos do Supabase.';
  }

  if (normalized.includes('already registered') || normalized.includes('already been registered')) {
    return 'Este email ja esta cadastrado.';
  }

  return message;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        setSession(data.session);
        setInitializing(false);
      }
    });

    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (nextSession?.user) {
        syncProfile(nextSession.user).catch(() => {
          // Profile sync is best-effort so auth does not get blocked by a DB policy/config issue.
        });
      }
    });

    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user: session?.user ?? null,
      initializing,
      configured: isSupabaseConfigured,
      signIn: async (email, password) => {
        if (!isSupabaseConfigured) {
          return { error: 'Configure EXPO_PUBLIC_SUPABASE_URL e EXPO_PUBLIC_SUPABASE_ANON_KEY no .env.' };
        }

        const normalizedEmail = email.trim().toLowerCase();
        const { data, error } = await supabase.auth.signInWithPassword({
          email: normalizedEmail,
          password
        });

        if (error) {
          return { error: getAuthMessage(error.message) };
        }

        if (data.user) {
          await syncProfile(data.user, { email: normalizedEmail }).catch(() => undefined);
        }

        return {};
      },
      signUp: async (name, email, password) => {
        if (!isSupabaseConfigured) {
          return { error: 'Configure EXPO_PUBLIC_SUPABASE_URL e EXPO_PUBLIC_SUPABASE_ANON_KEY no .env.' };
        }

        const normalizedName = name.trim();
        const normalizedEmail = email.trim().toLowerCase();
        const { data, error } = await supabase.auth.signUp({
          email: normalizedEmail,
          password,
          options: {
            data: {
              name: normalizedName
            }
          }
        });

        if (error) {
          return { error: getAuthMessage(error.message) };
        }

        if (data.user && data.session) {
          await syncProfile(data.user, { name: normalizedName, email: normalizedEmail }).catch(() => undefined);
          return {};
        }

        return { info: 'Conta criada. Confirme seu email para entrar.' };
      },
      signOut: async () => {
        await supabase.auth.signOut();
      }
    }),
    [initializing, session]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
