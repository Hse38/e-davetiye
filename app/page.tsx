"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotion } from "framer-motion";
import { CATEGORIES } from "@/lib/mock-data";
import { defaultTransition } from "@/lib/motion";
import CategoryCard from "@/components/home/CategoryCard";
import { getCategoryIcon } from "@/components/home/CategoryIcons";
import TrustReinforcement from "@/components/home/TrustReinforcement";

export default function HomePage() {
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : 0.6;
  const staggerDelay = reduceMotion ? 0 : 0.1;

  return (
    <main className="min-h-screen bg-cream">
      {/* 1. Top Navigation */}
      <header className="sticky top-0 z-10 px-4 py-5 sm:py-6 flex items-center justify-between max-w-3xl mx-auto bg-cream/80 backdrop-blur-sm border-b border-transparent">
        <Link
          href="/"
          className="font-serif text-xl text-charcoal tracking-tight focus:outline-none focus:ring-2 focus:ring-stone/30 focus:ring-offset-2 rounded-sm"
        >
          eDavetiye
        </Link>
        <nav className="flex items-center gap-6" aria-label="Ana menü">
          <Link
            href="/giris"
            className="font-sans text-sm text-stone hover:text-charcoal transition-colors relative after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-charcoal after:transition-[width] after:duration-200 hover:after:w-full focus:outline-none focus:ring-2 focus:ring-stone/30 focus:ring-offset-2 rounded-sm py-1"
          >
            Giriş
          </Link>
          <Link
            href="/kayit"
            className="font-sans text-sm text-charcoal font-medium hover:text-charcoal/80 transition-colors relative after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-charcoal after:transition-[width] after:duration-200 hover:after:w-full focus:outline-none focus:ring-2 focus:ring-stone/30 focus:ring-offset-2 rounded-sm py-1"
          >
            Kayıt
          </Link>
        </nav>
      </header>

      {/* 2. Hero / Guidance */}
      <section className="px-4 pt-14 pb-12 sm:pt-20 sm:pb-14 max-w-2xl mx-auto text-center">
        <motion.h1
          className="font-serif text-3xl sm:text-4xl text-charcoal font-medium mb-3 leading-tight"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          Hangi tür davetiye oluşturmak istiyorsun?
        </motion.h1>
        <motion.p
          className="font-sans text-stone text-base sm:text-lg max-w-md mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          Kategorilerden birini seç, şablonu özelleştir, anında yayınla.
        </motion.p>
      </section>

      {/* 3. Category cards */}
      <section className="px-4 pb-16 max-w-2xl mx-auto" aria-label="Davetiye kategorileri">
        <ul className="grid gap-4 sm:gap-5 list-none p-0 m-0">
          {CATEGORIES.map((cat, i) => (
            <li key={cat.id}>
              <CategoryCard
                category={cat}
                icon={getCategoryIcon(cat.slug)}
                index={i}
              />
            </li>
          ))}
        </ul>

        {/* 4. Trust reinforcement */}
        <div className="mt-14 pt-10 border-t border-sand/60">
          <TrustReinforcement />
        </div>
      </section>

      {/* 5. Footer */}
      <footer className="py-8 px-4 border-t border-sand/60">
        <p className="font-sans text-center text-xs text-stone/70">
          eDavetiye
        </p>
      </footer>
    </main>
  );
}
