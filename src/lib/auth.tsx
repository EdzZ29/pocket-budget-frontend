import * as SecureStore from "expo-secure-store";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Platform } from "react-native";

import { authApi, AuthUser } from "./api";

const TOKEN_KEY = "pb_access_token";

// SecureStore isn't available on web; fall back to localStorage there.
const storage = {
  get: (key: string): Promise<string | null> =>
    Platform.OS === "web"
      ? Promise.resolve(globalThis.localStorage?.getItem(key) ?? null)
      : SecureStore.getItemAsync(key),
  set: (key: string, value: string): Promise<void> =>
    Platform.OS === "web"
      ? Promise.resolve(globalThis.localStorage?.setItem(key, value))
      : SecureStore.setItemAsync(key, value),
  remove: (key: string): Promise<void> =>
    Platform.OS === "web"
      ? Promise.resolve(globalThis.localStorage?.removeItem(key))
      : SecureStore.deleteItemAsync(key),
};

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  /** True while restoring a persisted session on startup. */
  initializing: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [initializing, setInitializing] = useState(true);

  // Restore a persisted token and confirm it's still valid.
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const saved = await storage.get(TOKEN_KEY);
        if (saved) {
          const me = await authApi.me(saved);
          if (active) {
            setToken(saved);
            setUser(me);
          }
        }
      } catch {
        // Expired/invalid token — clear it and start signed out.
        await storage.remove(TOKEN_KEY);
      } finally {
        if (active) setInitializing(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  async function persist(accessToken: string, nextUser: AuthUser) {
    await storage.set(TOKEN_KEY, accessToken);
    setToken(accessToken);
    setUser(nextUser);
  }

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      initializing,
      signIn: async (email, password) => {
        const res = await authApi.login({ email, password });
        await persist(res.accessToken, res.user);
      },
      signUp: async (name, email, password) => {
        const res = await authApi.register({ name, email, password });
        await persist(res.accessToken, res.user);
      },
      signOut: async () => {
        await storage.remove(TOKEN_KEY);
        setToken(null);
        setUser(null);
      },
    }),
    [user, token, initializing],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
