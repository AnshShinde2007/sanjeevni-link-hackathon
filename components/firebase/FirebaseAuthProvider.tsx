"use client";

import { useEffect, useState } from "react";
import { auth } from "@/utils/firebase";
import { onAuthStateChanged, User, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { Button } from "../ui/button";

export function FirebaseAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider).catch(console.error);
  };

  if (loading) {
    return (
      <div className="flex grow items-center justify-center bg-background text-foreground">
        Loading...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex grow flex-col items-center justify-center space-y-4 bg-background text-foreground">
        <h1 className="text-2xl font-bold">Welcome to Sanjeevni-link</h1>
        <p>Please sign in to access the voice assistant.</p>
        <Button onClick={signInWithGoogle}>Sign in with Google</Button>
      </div>
    );
  }

  return <>{children}</>;
}
