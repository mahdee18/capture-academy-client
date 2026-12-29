import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { app } from "../firebase/firebase.config";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import axios from "axios";

export const AuthContext = createContext(null);

// Initialize once at module scope (prevents recreating on every render)
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "https://capture-academy-server-eta.vercel.app";

const AuthProviders = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

const createUser = useCallback(async (email, password) => {
  setLoading(true);
  try {
    return await createUserWithEmailAndPassword(auth, email, password);
  } catch (error) {
    setLoading(false);
    throw error;
  }
}, []);

const signInWithGoogle = useCallback(async () => {
  setLoading(true);
  try {
    return await signInWithPopup(auth, googleProvider);
  } catch (error) {
    setLoading(false);
    throw error;
  }
}, []);

const signIn = useCallback(async (email, password) => {
  setLoading(true);
  try {
    return await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    setLoading(false);
    throw error;
  }
}, []);

  const updateUserProfile = useCallback((name, photo) => {
    return updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photo,
    });
  }, []);

  const logOut = useCallback(() => {
    localStorage.removeItem("access-token");
    return signOut(auth);
  }, []);

  useEffect(() => {
    let isMounted = true;

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!isMounted) return;
      setUser(currentUser);

      if (currentUser?.email) {
        try {
          const { data } = await axios.post(`${API_BASE_URL}/jwt`, {
            email: currentUser.email,
          });
          if (data?.token) {
            localStorage.setItem("access-token", data.token);
          }
        } catch (error) {
          console.error("Failed to fetch access token:", error?.message);
          localStorage.removeItem("access-token");
        } finally {
          if (isMounted) setLoading(false);
        }
      } else {
        localStorage.removeItem("access-token");
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  const authInfo = useMemo(
    () => ({
      user,
      loading,
      createUser,
      signInWithGoogle,
      signIn,
      updateUserProfile,
      logOut,
    }),
    [user, loading, createUser, signInWithGoogle, signIn, updateUserProfile, logOut]
  );

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProviders;