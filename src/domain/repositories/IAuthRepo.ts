import type { User } from 'firebase/auth';

export type AuthProfile = {
  name?: string;
  phone?: string;
  address?: string;
  role?: string; // 'citizen' | 'admin' | 'manager' | 'field', etc.
};

export type SignUpArgs = {
  email: string;
  password: string;
  profile?: AuthProfile;
};

export type AuthResult = {
  user: User;
  role?: string;
};

export interface IAuthRepo {
  signIn(email: string, password: string): Promise<AuthResult>;
  signUp(args: SignUpArgs): Promise<AuthResult>;
  signOut(): Promise<void>;
  onAuthStateChanged(cb: (user: User | null) => void): () => void;
  getUserRole(uid: string): Promise<string | undefined>;
}
