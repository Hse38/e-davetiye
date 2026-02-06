"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth-context";
import { fadeUp, defaultTransition } from "@/lib/motion";

export default function RegisterPage() {
  const router = useRouter();
  const { register, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const result = await register(email, password, name || undefined);
    if (result.ok) router.push("/panel");
    else setError(result.error ?? "Kayıt oluşturulamadı.");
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
        <h1 className="font-serif text-2xl text-charcoal mb-2">Kayıt ol</h1>
        <p className="font-sans text-stone text-sm mb-6">
          Hesap oluştur, davetiyelerini yönet
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block font-sans text-sm text-charcoal mb-1">
              Ad (isteğe bağlı)
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-sand bg-white text-charcoal font-sans focus:outline-none focus:ring-2 focus:ring-stone/30"
              placeholder="Adın"
            />
          </div>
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
              Şifre (en az 6 karakter)
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full px-4 py-3 rounded-lg border border-sand bg-white text-charcoal font-sans focus:outline-none focus:ring-2 focus:ring-stone/30"
            />
          </div>
          {error && <p className="font-sans text-sm text-red-600/90">{error}</p>}
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-charcoal text-cream font-sans font-medium hover:bg-charcoal/90 transition-colors"
          >
            Kayıt ol
          </button>
        </form>

        <p className="font-sans text-stone text-sm text-center mt-6">
          Zaten hesabın var mı?{" "}
          <Link href="/giris" className="text-charcoal font-medium underline">
            Giriş yap
          </Link>
        </p>
      </motion.div>
    </main>
  );
}
