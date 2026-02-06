"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth-context";
import { fadeUp, defaultTransition } from "@/lib/motion";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") ?? "/panel";
  const { login, loginWithGoogle, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const result = await login(email, password);
    if (result.ok) router.push(redirect);
    else setError(result.error ?? "Giriş yapılamadı.");
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-cream flex items-center justify-center">
        <p className="font-sans text-stone">Yükleniyor...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cream flex flex-col items-center justify-center px-4 py-12">
      <motion.div
        className="w-full max-w-sm"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={defaultTransition}
      >
        <Link href="/" className="inline-block font-serif text-xl text-charcoal mb-8">
          eDavetiye
        </Link>
        <h1 className="font-serif text-2xl text-charcoal mb-2">Giriş yap</h1>
        <p className="font-sans text-stone text-sm mb-6">
          Hesabınla devam et
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block font-sans text-sm text-charcoal mb-1">
              E-posta
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg border border-sand bg-white text-charcoal font-sans focus:outline-none focus:ring-2 focus:ring-stone/30"
              placeholder="ornek@email.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="block font-sans text-sm text-charcoal mb-1">
              Şifre
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg border border-sand bg-white text-charcoal font-sans focus:outline-none focus:ring-2 focus:ring-stone/30"
            />
          </div>
          {error && <p className="font-sans text-sm text-red-600/90">{error}</p>}
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-charcoal text-cream font-sans font-medium hover:bg-charcoal/90 transition-colors"
          >
            Giriş yap
          </button>
        </form>

        <div className="relative my-6">
          <span className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-sand" />
          </span>
          <span className="relative flex justify-center font-sans text-xs text-stone bg-cream px-2">
            veya
          </span>
        </div>

        <button
          type="button"
          onClick={async () => {
            await loginWithGoogle();
            router.push(redirect);
          }}
          className="w-full py-3 rounded-lg border border-sand font-sans text-charcoal hover:bg-sand/30 transition-colors flex items-center justify-center gap-2"
        >
          <span>Google ile giriş yap</span>
        </button>

        <p className="font-sans text-stone text-sm text-center mt-6">
          Hesabın yok mu?{" "}
          <Link href="/kayit" className="text-charcoal font-medium underline">
            Kayıt ol
          </Link>
        </p>
      </motion.div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-cream flex items-center justify-center">
        <p className="font-sans text-stone">Yükleniyor...</p>
      </main>
    }>
      <LoginForm />
    </Suspense>
  );
}
