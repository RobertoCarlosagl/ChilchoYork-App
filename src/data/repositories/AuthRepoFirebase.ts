import { auth, db, onAuthStateChanged } from '../../services/firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

export interface IAuthRepo {
  signIn(email: string, password: string): Promise<{ user: User; role?: string }>;
  signUp(args: {
    email: string;
    password: string;
    profile?: { name?: string; phone?: string; address?: string; role?: string };
  }): Promise<{ user: User; role?: string }>;
  signOut(): Promise<void>;
  onAuthStateChanged(cb: (user: User | null) => void): () => void;
  getUserRole(uid: string): Promise<string | undefined>;
}

export const AuthRepoFirebase: IAuthRepo = {
  async signIn(email, password) {
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    const role = await this.getUserRole(cred.user.uid);
    return { user: cred.user, role };
  },

  async signUp({ email, password, profile }) {
    const { user } = await createUserWithEmailAndPassword(auth, email.trim(), password);

    if (profile?.name) {
      await updateProfile(user, { displayName: profile.name });
    }

    await setDoc(
      doc(db, 'users', user.uid),
      {
        name: profile?.name ?? '',
        phone: profile?.phone ?? '',
        address: profile?.address ?? '',
        role: profile?.role ?? 'citizen',
        email: email.trim(),
        createdAt: serverTimestamp(),
      },
      { merge: true }
    );

    return { user, role: profile?.role ?? 'citizen' };
  },

  async signOut() {
    await signOut(auth);
  },

  onAuthStateChanged(cb) {
    return onAuthStateChanged(auth, cb);
  },

  async getUserRole(uid) {
    const snap = await getDoc(doc(db, 'users', uid));
    return snap.exists() ? (snap.data() as any).role : undefined;
  },
};

export type { User };
