import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { AGENCY_CONTACT } from '../data/agencyData';
import { auth, db, googleProvider } from '../lib/firebase';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  adminRole: 'owner' | 'admin' | null;
  checkingAdmin: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminRole, setAdminRole] = useState<'owner' | 'admin' | null>(null);
  const [checkingAdmin, setCheckingAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthError(null);

      if (!nextUser) {
        setIsAdmin(false);
        setAdminRole(null);
        setCheckingAdmin(false);
        setAuthReady(true);
        return;
      }

      setCheckingAdmin(true);
      try {
        if (!nextUser.emailVerified) {
          setIsAdmin(false);
          setAdminRole(null);
          return;
        }

        if (
          nextUser.email &&
          nextUser.email.toLowerCase() === AGENCY_CONTACT.ownerAdminEmail.toLowerCase()
        ) {
          setIsAdmin(true);
          setAdminRole('owner');
          return;
        }

        const adminDoc = await getDoc(doc(db, 'admins', nextUser.uid));
        if (adminDoc.exists()) {
          const data = adminDoc.data();
          setIsAdmin(true);
          setAdminRole(data.role === 'owner' ? 'owner' : 'admin');
        } else {
          setIsAdmin(false);
          setAdminRole(null);
        }
      } catch {
        setIsAdmin(false);
        setAdminRole(null);
      } finally {
        setCheckingAdmin(false);
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : '';
      if (message.includes('popup-closed-by-user')) {
        setAuthError('Sign-in popup was closed before completing authentication.');
      } else if (message.includes('popup-blocked')) {
        setAuthError('Your browser blocked the Google sign-in popup. Please allow popups and try again.');
      } else if (message.includes('network-request-failed')) {
        setAuthError('Network error during sign-in. Please check your connection and try again.');
      } else {
        setAuthError('Unable to complete Google sign-in right now. Please try again.');
      }
    }
  };

  const logout = async () => {
    await signOut(auth);
    setIsAdmin(false);
    setAdminRole(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        adminRole,
        checkingAdmin,
        authError,
        signInWithGoogle,
        logout,
        clearAuthError: () => setAuthError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
