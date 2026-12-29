"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { User } from "firebase/auth";
import { isFirebaseConfigured } from "../lib/firebase";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  firebaseReady: boolean;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (
    name: string,
    email: string,
    password: string
  ) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false);
      return;
    }

    let active = true;
    let unsubscribe: (() => void) | undefined;

    Promise.all([import("firebase/auth"), import("../lib/firebase")]).then(
      ([{ onAuthStateChanged }, { getFirebaseAuth }]) => {
        if (!active) return;
        const auth = getFirebaseAuth();
        if (!auth) {
          setLoading(false);
          return;
        }
        unsubscribe = onAuthStateChanged(auth, (currentUser) => {
          setUser(currentUser);
          setLoading(false);
        });
      }
    );

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const signInWithEmail = async (email: string, password: string) => {
    const [{ signInWithEmailAndPassword }, { getFirebaseAuth }] =
      await Promise.all([import("firebase/auth"), import("../lib/firebase")]);
    const auth = getFirebaseAuth();
    if (!auth) {
      throw new Error(
        "Firebase is not configured yet. Add your NEXT_PUBLIC_FIREBASE_* keys to .env."
      );
    }
    await signInWithEmailAndPassword(auth, email, password);
  };

  const signUpWithEmail = async (
    name: string,
    email: string,
    password: string
  ) => {
    const [
      { createUserWithEmailAndPassword, updateProfile },
      { getFirebaseAuth },
      { upsertUserProfile },
    ] = await Promise.all([
      import("firebase/auth"),
      import("../lib/firebase"),
      import("../lib/storefrontFirestore"),
    ]);

    const auth = getFirebaseAuth();
    if (!auth) {
      throw new Error(
        "Firebase is not configured yet. Add your NEXT_PUBLIC_FIREBASE_* keys to .env."
      );
    }
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    if (name.trim()) {
      await updateProfile(credential.user, { displayName: name.trim() });
    }
    await upsertUserProfile({
      uid: credential.user.uid,
      email: credential.user.email || email,
      displayName: name.trim() || "Customer",
    });
  };

  const signInWithGoogle = async () => {
    const [
      { GoogleAuthProvider, signInWithPopup },
      { getFirebaseAuth },
      { upsertUserProfile },
    ] = await Promise.all([
      import("firebase/auth"),
      import("../lib/firebase"),
      import("../lib/storefrontFirestore"),
    ]);

    const auth = getFirebaseAuth();
    if (!auth) {
      throw new Error(
        "Firebase is not configured yet. Add your NEXT_PUBLIC_FIREBASE_* keys to .env."
      );
    }
    const provider = new GoogleAuthProvider();
    const credential = await signInWithPopup(auth, provider);
    await upsertUserProfile({
      uid: credential.user.uid,
      email: credential.user.email || "",
      displayName: credential.user.displayName || "Customer",
    });
  };

  const logout = async () => {
    const [{ signOut }, { getFirebaseAuth }] = await Promise.all([
      import("firebase/auth"),
      import("../lib/firebase"),
    ]);
    const auth = getFirebaseAuth();
    if (!auth) return;
    await signOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        firebaseReady: isFirebaseConfigured,
        signInWithEmail,
        signUpWithEmail,
        signInWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};
