"use client";

import React, { createContext, useContext, useCallback, useState, useEffect } from "react";
import type { User } from "./types";
import { findUserByEmail, createUser } from "./store";

const STORAGE_KEY = "edavetiye_user";

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (email: string, password: string, name?: string) => Promise<{ ok: boolean; error?: string }>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function loadUserFromStorage(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as User;
    return parsed && parsed.id && parsed.email ? parsed : null;
  } catch {
    return null;
  }
}

function saveUserToStorage(user: User | null): void {
  if (typeof window === "undefined") return;
  if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  else localStorage.removeItem(STORAGE_KEY);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setUser(loadUserFromStorage());
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const u = findUserByEmail(email);
    if (!u) return { ok: false, error: "Bu e-posta ile kayıtlı hesap bulunamadı." };
    if (!password || password.length < 4) return { ok: false, error: "Geçersiz şifre." };
    setUser(u);
    saveUserToStorage(u);
    return { ok: true };
  }, []);

  const register = useCallback(async (email: string, password: string, name?: string) => {
    if (findUserByEmail(email))
      return { ok: false, error: "Bu e-posta adresi zaten kullanılıyor." };
    if (!password || password.length < 6)
      return { ok: false, error: "Şifre en az 6 karakter olmalı." };
    const u = createUser(email, password, name);
    setUser(u);
    saveUserToStorage(u);
    return { ok: true };
  }, []);

  const loginWithGoogle = useCallback(async () => {
    const u: User = {
      id: "google-" + Math.random().toString(36).slice(2, 10),
      email: "kullanici@gmail.com",
      name: "Google Kullanıcı",
      provider: "google",
      createdAt: new Date().toISOString(),
    };
    setUser(u);
    saveUserToStorage(u);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    saveUserToStorage(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, register, loginWithGoogle, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
