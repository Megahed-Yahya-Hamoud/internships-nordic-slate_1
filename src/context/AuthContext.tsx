import React, { createContext, useCallback, useContext, useState } from "react";
import { UserAccount } from "@/types/models";

const AUTH_STORAGE_KEY = "ns_auth_user";

type AuthContextValue = {
  user: UserAccount | null;
  isAuthenticated: boolean;
  loginSession: (account: UserAccount) => void;
  logoutSession: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function readInitialUser(): UserAccount | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && parsed.email) {
      return parsed as UserAccount;
    }
  } catch {
    // Ignore parse errors
  }
  return null;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserAccount | null>(readInitialUser);

  const loginSession = useCallback((account: UserAccount) => {
    const safeUser: UserAccount = {
      id: account.id,
      username: account.username,
      email: account.email,
    };
    setUser(safeUser);
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(safeUser));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const logoutSession = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        loginSession,
        logoutSession,
      }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
