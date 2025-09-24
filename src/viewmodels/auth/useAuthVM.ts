import { useCallback, useState } from 'react';
import type { SignUpArgs } from '../../domain/repositories/IAuthRepo';
import { AuthRepoFirebase } from '../../data/repositories/AuthRepoFirebase';

type State = {
  email: string;
  password: string;
  loading: boolean;
  error: string | null;
};

type Actions = {
  setEmail: (v: string) => void;
  setPassword: (v: string) => void;
  resetError: () => void;
  signIn: () => Promise<boolean>;
  signUp: (args: SignUpArgs) => Promise<boolean>;
};

const mapAuthError = (code?: string) => {
  switch (code) {
    case 'auth/user-not-found':
      return 'Correo no registrado.';
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Contraseña incorrecta.';
    case 'auth/invalid-email':
      return 'Correo inválido.';
    case 'auth/too-many-requests':
      return 'Demasiados intentos. Intenta más tarde.';
    case 'auth/network-request-failed':
      return 'Sin conexión. Verifica tu red.';
    case 'auth/weak-password':
      return 'La contraseña es demasiado débil.';
    default:
      return 'Ocurrió un error inesperado.';
  }
};

export function useAuthVM(): { state: State; actions: Actions } {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetError = useCallback(() => setError(null), []);

  const signIn = useCallback(async () => {
    if (!email || !password) {
      setError('Completa correo y contraseña.');
      return false;
    }
    setLoading(true);
    setError(null);
    try {
      await AuthRepoFirebase.signIn(email.trim(), password);
      // Nota: RootNavigator redirige por sesión (onAuthStateChanged).
      return true;
    } catch (e: any) {
      setError(mapAuthError(e?.code));
      return false;
    } finally {
      setLoading(false);
    }
  }, [email, password]);

  const signUp = useCallback(async (args: SignUpArgs) => {
    if (!args.email || !args.password) {
      setError('Correo y contraseña son obligatorios.');
      return false;
    }
    setLoading(true);
    setError(null);
    try {
      await AuthRepoFirebase.signUp({
        email: args.email.trim(),
        password: args.password,
        profile: args.profile,
      });
      // Si prefieres mantener al usuario dentro tras registro,
      // puedes no navegar a Login y dejar que onAuthStateChanged te lleve al AppStack.
      return true;
    } catch (e: any) {
      setError(mapAuthError(e?.code));
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    state: { email, password, loading, error },
    actions: { setEmail, setPassword, resetError, signIn, signUp },
  };
}
